/*---
description: lumen jit::x64::array_loop::rect::rectangular_offsets_and_wrapping_shifts
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        const input = Array.from({length: 8300}, () => 0);
        const samples = [2**63 + 2048, -(2**63 + 2048), 2**84, Infinity,
                         -Infinity, NaN, -4096.75, 2**32 + 6144];
        for (let i = 0; i < samples.length; i++) input[i] = samples[i];
        input[4148] = 2048;
        input[8205] = 4096;
        function store(dst) {
            for (let y = 1; y < 2; y++)
                for (let x = 0; x < 10; x++) {
                    const j = y * 4100 + x;
                    dst[j] = (input[j - 4100] + input[j + 40] + input[j + 4096]) >> 11;
                }
        }
        const dst = new Int8Array(4110);
        for (let n = 0; n < 40; n++) store(dst);
        checkEval(dst.subarray(4100).join(), "1,-1,0,0,0,0,-2,3,1,2");
    

;__ce.end(undefined);
