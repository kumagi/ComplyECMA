/*---
description: jint SwitchTests::LabeledBreakStillEscapesLabeledSwitch
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval((function () {
                function f(e) {
                    var o = 0;
                    e: switch (e) {
                        case 1: o = 8; break e;
                        default: o = 29;
                    }
                    o = 100;
                    return o;
                }
                return f(1);
            })(), "100");

;__ce.end(undefined);
