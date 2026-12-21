/*---
description: lumen bytecode::closure_sum::tests::hot_calls_preserve_coercion_and_live_inputs
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function fold(arg) {
                const make = a => k => a + k, f = make(arg);
                let s = 4;
                for(let k=1;k<8;++k) s += f(k);
                return s;
            }
            function hot(x) {
                let v;
                for(let j=0;j<80;++j) v=fold(x);
                return v;
            }
            let calls = 0;
            checkEval([hot(9),hot(-4),hot(0.5),hot("x"),hot({valueOf(){return ++calls}}),
             calls,hot(2147483647),hot(-0),hot(9007199254740992)].join("|"), "95|4|35.5|4x1x2x3x4x5x6x7|3931|560|15032385561|32|63050394783186980");
        

;__ce.end(undefined);
