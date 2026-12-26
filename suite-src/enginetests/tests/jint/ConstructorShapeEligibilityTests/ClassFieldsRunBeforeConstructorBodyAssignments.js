/*---
description: jint ConstructorShapeEligibilityTests::ClassFieldsRunBeforeConstructorBodyAssignments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class D { y = 1; constructor() { this.z = 2; } } var d1 = new D(); var d2 = new D(); var d3 = new D();
;
checkEval(Object.keys(d1).join(','), "y,z");
checkEval(Object.keys(d3).join(','), "y,z");

;__ce.end(undefined);
