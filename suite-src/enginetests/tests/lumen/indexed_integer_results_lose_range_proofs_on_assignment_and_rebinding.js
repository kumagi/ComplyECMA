/*---
description: lumen indexed_integer_results_lose_range_proofs_on_assignment_and_rebinding
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        var a = new Uint32Array([4294967295, 2147483648, 0, 12345]);
        function adjust(i, large) {
            var x = a[i];
            var y = (x + 5) >>> 0;
            var z = (y - x) >> 1;
            x = large * y;
            var shifted = x >>> 1;
            return [y, z, shifted].join(',');
        }
        var h = 0, out = [];
        for (var i=0; i<500; ++i) h = (h + adjust(i & 3, i).length) | 0;
        out.push(h);
        for (var v of [0.25, 2**63 + 4096, -(2**62), NaN, Infinity]) {
            for (var i=0; i<5; ++i) out.push(adjust(i, v));
        }
        a = new Float64Array([2**63 + 4096, -4.5, Infinity, -0]);
        for (var i=0; i<4; ++i) out.push(adjust(i, 0.25));
        var calls=0;
        a = [{valueOf(){ ++calls; return 7; }}];
        out.push(adjust(0, 1), calls);
        checkEval(out.join('|'), "6455|4,2,0|2147483653,2,268435456|5,2,0|12350,2,1543|0,0,0|4,2,8192|2147483653,2,0|5,2,8192|12350,2,25165824|0,0,0|4,2,0|2147483653,2,0|5,2,0|12350,2,0|0,0,0|4,2,0|2147483653,2,0|5,2,0|12350,2,0|0,0,0|4,2,0|2147483653,2,0|5,2,0|12350,2,0|0,0,0|4096,0,512|0,2,0|0,0,0|5,2,0|12,2,6|2");
    

;__ce.end(undefined);
