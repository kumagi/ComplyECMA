/*---
description: jint ConstructorShapeEligibilityTests::EligibleConstructorShapesFromThirdInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() { this.a = 1; this.b = 2; } var t1 = new T(); var t2 = new T(); var t3 = new T(); var t4 = new T();
;
checkEval(t1.a, "1");
checkEval(t3.b, "2");
checkEval(Object.keys(t1).join(','), "a,b");
checkEval(Object.keys(t3).join(','), "a,b");
checkEval('a' in t3 && 'b' in t3 && !('c' in t3), "true");

;__ce.end(undefined);
