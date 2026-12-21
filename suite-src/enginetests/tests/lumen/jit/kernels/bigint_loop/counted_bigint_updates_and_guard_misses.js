/*---
description: lumen jit::kernels::bigint_loop::counted_bigint_updates_and_guard_misses
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function step(x, factor, divisor, start, limit) {
            let i = start;
            for (; i <= limit; i++) x = (3n + factor * (x + x)) % divisor;
            return x + ':' + i;
        }
        function grow(x, n) {
            for(let i=0; i<n; i++) x = (x + 4n) * 2n;
            return x;
        }
        function square(x) {
            for(let i=0; i<3; i++) x = x * x + 1n;
            return x;
        }
        let out = [];
        for (let n of [0,1,2,5,18,103]) {
            out.push(step(17n, 9n, 101n, 1, n), grow(2n,n));
        }
        out.push(step(18446744073709551615n, 5n, 18446744073709551557n, 0, 15));
        out.push(step(-5n, 7n, 11n, 0, 8), step(1n<<95n, 2n, 9n, 0, 5));
        out.push(step(3n, 9n, -11n, 1.5, 4), square(2n));
        let effects = 0;
        let factor = {valueOf() { effects++; return 4n; }};
        out.push(step(5n, factor, 7n, 0, 3), effects);
        try { step(1n, 3n, 0n, 1, 3); } catch(e) { out.push(e.name); }
        try { step(1n, 3, 9n, 1, 3); } catch(e) { out.push(e.name); }
        checkEval(out.join('|'), "17:1|2|6:2|12|10:3|32|62:6|312|21:19|2621432|82:104|101412048018258352119736256430072|583333333333333333:16|1:9|5:6|1:4.5|677|3:4|4|RangeError|TypeError");
    

;__ce.end(undefined);
