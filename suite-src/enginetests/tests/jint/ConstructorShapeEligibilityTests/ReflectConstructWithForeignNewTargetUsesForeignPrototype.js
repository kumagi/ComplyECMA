/*---
description: jint ConstructorShapeEligibilityTests::ReflectConstructWithForeignNewTargetUsesForeignPrototype
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function A() { this.x = 1; }
function C() {}
var a1 = new A();                    // #1: dictionary
var a2 = new A();                    // #2: dictionary; promotes A
var r = Reflect.construct(A, [], C); // #3: shaped against C.prototype's root
var a3 = new A();                    // #4: shaped against A.prototype's root
;
checkEval(Object.getPrototypeOf(r) === C.prototype, "true");
checkEval(r.x, "1");

;__ce.end(undefined);
