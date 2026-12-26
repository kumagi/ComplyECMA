/*---
description: jint SwitchTests::UnlabeledBreakInNestedSwitchStaysInnermost
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

            checkEval((function () {
                function f(x) {
                    var o = 0;
                    outer: switch (x) {
                        default:
                            switch (x) { case 5: o = 1; break; }
                            o = 2;
                    }
                    return o;
                }
                return f(5);
            })(), "2");

;__ce.end(undefined);
