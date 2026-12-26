/*---
description: jint FixedSlotLexicalBindingTests::ALetSlotShadowsAnOuterBindingWhileStillInTheDeadZone
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            var shared = 'outer';
            function f(a) {
                var seen;
                try { seen = shared; } catch (e) { seen = e.constructor.name; }
                let shared = a;
                return seen + ':' + shared;
            }
;
checkEval(f('inner'), "ReferenceError:inner");

;__ce.end(undefined);
