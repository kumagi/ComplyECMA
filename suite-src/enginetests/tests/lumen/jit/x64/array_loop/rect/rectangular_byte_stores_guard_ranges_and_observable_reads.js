/*---
description: lumen jit::x64::array_loop::rect::rectangular_byte_stores_guard_ranges_and_observable_reads
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let data = Array.from({length: 24}, (_, i) => i * 5);
        function map(out, bias) {
            for (let row = 1; row < 4; row++)
                for (let col = 1; col < 5; col++) {
                    const at = row * 6 + col;
                    out[at] = (data[at-2] - data[at+1] * 2 + bias) >> 1;
                }
        }
        let buf = new Uint8Array(26);
        let view = buf.subarray(2);
        for(let n=0;n<40;n++) map(view, 1);
        [buf[8],buf[9],buf[12],buf[13],buf[24],buf[25]].join()
;

        let calls=0;
        Object.defineProperty(data, 5, {get(){calls++; return 13}});
        map(view,1);
        let first=view[7];
        data=[1,2];
        map(view,1);
        checkEval([calls,first,view[7],view[22]].join(), "1,223,0,0");
    

;__ce.end(undefined);
