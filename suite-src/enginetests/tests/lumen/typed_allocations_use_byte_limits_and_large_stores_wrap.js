/*---
description: lumen typed_allocations_use_byte_limits_and_large_stores_wrap
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        let n = (1 << 20) + 7;
        let a = new Float32Array(n);
        a[n-1] = 1.25;
        let b = new Uint8Array(a);
        if (a.byteLength !== 4*n || b[n-1] !== 1 || b[0] !== 0) throw Error("allocation");
        let buf = b.buffer.transfer(n+1);
        if (b.length || new Uint8Array(buf)[n-1] !== 1) throw Error("transfer");
        let threw = false;
        try { new Float64Array(2 ** 48); } catch (e) { threw = e instanceof RangeError; }
        if (!threw) throw Error("limit");
        function put(a, v) { a[0] = v; return a[0]; }
        let x = new Uint32Array(1);
        for (let j = 0; j < 40; ++j) {
            if (put(x, 2**64 + 4096) !== 4096 || put(x, -(2**64 + 4096)) !== 4294963200 ||
                put(x, Infinity) !== 0 || put(x, NaN) !== 0) throw Error("wrap");
        }
        checkEval("passed", "passed");
        

;__ce.end(undefined);
