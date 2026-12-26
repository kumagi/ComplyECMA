/*---
description: jint ConstructorShapeEligibilityTests::PrivateFieldsDoNotBlockEligibility
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C { #p = 5; x = 1; getP() { return this.#p; } } var c1 = new C(); var c2 = new C(); var c3 = new C();
;
checkEval(c3.x, "1");
checkEval(c1.getP(), "5");
checkEval(c3.getP(), "5");
checkEval(Object.keys(c3).join(','), "x");

;__ce.end(undefined);
