/*---
description: jint FixedSlotLexicalBindingTests::RecursiveFramesEachGetTheirOwnDeadZone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function fib(n) {
                var seen;
                try { seen = memo; } catch (e) { seen = 1; }
                const memo = n < 2 ? n : fib(n - 1) + fib(n - 2);
                return memo + (seen - 1);
            }
;
checkEval(fib(15), "610");

;__ce.end(undefined);
