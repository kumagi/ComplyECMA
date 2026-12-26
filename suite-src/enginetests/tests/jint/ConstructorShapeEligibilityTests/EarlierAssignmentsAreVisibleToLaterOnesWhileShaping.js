/*---
description: jint ConstructorShapeEligibilityTests::EarlierAssignmentsAreVisibleToLaterOnesWhileShaping
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() { this.a = 1; this.b = this.a + 1; } var t1 = new T(); var t2 = new T(); var t3 = new T();
;
checkEval(t1.b, "2");
checkEval(t3.b, "2");

;__ce.end(undefined);
