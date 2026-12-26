/*---
description: jint TailCallOptimizationTests::BaseConstructorTailCallDoesNotReplaceDerivedFrame
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
"use strict";
function target() {
    return { expected: true };
}
class Base {
    constructor() {
        return target();
    }
}
class Derived extends Base {}
checkEval(new Derived().expected, "true");

;__ce.end(undefined);
