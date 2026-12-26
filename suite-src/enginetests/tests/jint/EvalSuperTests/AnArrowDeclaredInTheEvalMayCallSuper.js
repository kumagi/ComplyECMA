/*---
description: jint EvalSuperTests::AnArrowDeclaredInTheEvalMayCallSuper
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var ran = false; class B { constructor() { ran = true; } }
;
class D extends B { constructor() { eval("(() => super())()"); } }
;
new D();
;
checkEval(ran, "true");
});

testCase(1, function () {
var ran = false; class B { constructor() { ran = true; } }
;
class D extends B { constructor() { eval("(() => (() => super())())()"); } }
;
new D();
;
checkEval(ran, "true");
});

testCase(2, function () {
var ran = false; class B { constructor() { ran = true; } }
;
class D extends B { constructor() { eval("(() => { let f = () => super(); f(); })()"); } }
;
new D();
;
checkEval(ran, "true");
});

;__ce.end(undefined);
