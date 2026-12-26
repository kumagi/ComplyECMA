/*---
description: jint ConstructorShapeEligibilityTests::DerivedConstructorOverEligibleBaseShapesFromThirdInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A { constructor() { this.x = 1; } }
class B extends A { constructor() { super(); this.y = 2; } }
var b1 = new B();
var b2 = new B();
var b3 = new B();
;
checkEval(b3.x, "1");
checkEval(b3.y, "2");
checkEval(Object.keys(b1).join(','), "x,y");
checkEval(Object.keys(b3).join(','), "x,y");
checkEval(b3 instanceof B && b3 instanceof A, "true");

;__ce.end(undefined);
