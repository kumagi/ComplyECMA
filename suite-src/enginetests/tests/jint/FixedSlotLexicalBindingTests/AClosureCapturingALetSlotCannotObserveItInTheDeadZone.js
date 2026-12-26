/*---
description: jint FixedSlotLexicalBindingTests::AClosureCapturingALetSlotCannotObserveItInTheDeadZone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            function make(a) {
                var peek = function () { return x; };
                var early;
                try { early = peek(); } catch (e) { early = e.constructor.name; }
                let x = a;
                return early + ':' + peek();
            }
;
checkEval(make(7), "ReferenceError:7");

;__ce.end(undefined);
