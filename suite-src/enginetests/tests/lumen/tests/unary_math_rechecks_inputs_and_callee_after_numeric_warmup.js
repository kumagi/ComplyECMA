/*---
description: lumen tests::unary_math_rechecks_inputs_and_callee_after_numeric_warmup
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

        function read(x) { return Math.cos(x); }
        for (let i = 0; i < 1000; ++i) read(i);
        let log = [];
        const input = {valueOf() {
            log.push("coerce");
            Math.cos = function(y) { return y === input ? 42 : 0; };
            return 0;
        }};
        log.push(read(input), read(input));
        try { Math.sin({valueOf() { throw 7; }}); } catch (e) { log.push(e); }
        log.push(Object.is(Math.sin(-0), -0), Number.isNaN(Math.sin()));
        checkEval(log.join(), "coerce,1,42,7,true,true");
        

;__ce.end(undefined);
