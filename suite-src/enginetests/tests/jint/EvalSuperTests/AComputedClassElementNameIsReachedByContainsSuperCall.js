/*---
description: jint EvalSuperTests::AComputedClassElementNameIsReachedByContainsSuperCall
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var ran = false;
class B { constructor() { ran = true; } }
class D extends B { constructor() { eval("class X { [super()]() {} }"); } }
new D();
;
checkEval(ran, "true");

;__ce.end(undefined);
