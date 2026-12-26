/*---
description: jint ConstructorShapeEligibilityTests::ClassFieldOnlyInstanceShapesFromThirdInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A { x = 1 } var a1 = new A(); var a2 = new A(); var a3 = new A(); var a4 = new A();
;
checkEval(a1.x, "1");
checkEval(a3.x, "1");

;__ce.end(undefined);
