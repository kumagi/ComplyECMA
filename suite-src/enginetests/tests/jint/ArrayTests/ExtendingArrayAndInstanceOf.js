/*---
description: jint ArrayTests::ExtendingArrayAndInstanceOf
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

                class MyArr extends Array {
                    constructor(...args) {
                        super(...args);
                    } 
                }
;
const a = new MyArr(1,2);
;
checkEval(a instanceof MyArr, "true");

;__ce.end(undefined);
