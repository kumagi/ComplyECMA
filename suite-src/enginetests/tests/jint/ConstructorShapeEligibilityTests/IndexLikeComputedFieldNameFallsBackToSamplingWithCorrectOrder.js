/*---
description: jint ConstructorShapeEligibilityTests::IndexLikeComputedFieldNameFallsBackToSamplingWithCorrectOrder
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class B { b = 2; ['0'] = 1 } var b1 = new B(); var b2 = new B(); var b3 = new B();
;
checkEval(Object.keys(b1).join(','), "0,b");
checkEval(b1[0], "1");
checkEval(b1.b, "2");

;__ce.end(undefined);
