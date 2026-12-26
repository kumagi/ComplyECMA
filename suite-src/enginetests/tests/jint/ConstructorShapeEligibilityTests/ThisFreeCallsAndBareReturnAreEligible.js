/*---
description: jint ConstructorShapeEligibilityTests::ThisFreeCallsAndBareReturnAreEligible
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() { this.abs = Math.abs(-5); this.t = Date.now(); return; } var t1 = new T(); var t2 = new T(); var t3 = new T();
;
checkEval(t3.abs, "5");
checkEval(Object.keys(t3).join(','), "abs,t");

;__ce.end(undefined);
