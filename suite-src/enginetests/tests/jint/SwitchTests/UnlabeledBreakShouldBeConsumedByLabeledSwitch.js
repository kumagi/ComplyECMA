/*---
description: jint SwitchTests::UnlabeledBreakShouldBeConsumedByLabeledSwitch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval((function () {
                function f(e) {
                    var o = 0;
                    e: switch (e) {
                        case 1: o = 8; break;
                        default: o = 29;
                    }
                    return o;
                }
                return f(1);
            })(), "8");

;__ce.end(undefined);
