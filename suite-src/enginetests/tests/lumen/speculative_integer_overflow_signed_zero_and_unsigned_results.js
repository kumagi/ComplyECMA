/*---
description: lumen speculative_integer_overflow_signed_zero_and_unsigned_results
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function shift(n) {
            let s=0;
            for (let i=0;i<n;i++) s=(s<<1)^i;
            return s;
        }
        function add(x) {
            for(let i=0;i<8;i++) x+=i|1;
            return x;
        }
        function mul(x) {
            for(let i=0;i<4;i++) x*=2-(i&3);
            return Object.is(x,-0);
        }
        function unsigned(x) {
            for(let i=0;i<4;i++) x=(x-i)>>>0;
            return x;
        }
        checkEval([shift(5000),add(2147483640),add(-0),add(0.125),add(NaN),
         add(-2147483648),mul(-1),mul(1),unsigned(2)].join('|'), "118008207|2147483672|32|32.125|NaN|-2147483616|false|true|4294967292");
    

;__ce.end(undefined);
