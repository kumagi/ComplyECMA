/*---
description: jint ConstructorShapeEligibilityTests::PrototypeReassignmentBetweenConstructionsIsHonoured
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() { this.a = 1; }
var t0a = new T();
var t0b = new T();
var t1 = new T();
T.prototype = { tag: 'p2' };
var t2 = new T();
var t3 = new T();
;
checkEval(t2.a, "1");
checkEval(t2.tag, "p2");
checkEval('tag' in t1, "false");

;__ce.end(undefined);
