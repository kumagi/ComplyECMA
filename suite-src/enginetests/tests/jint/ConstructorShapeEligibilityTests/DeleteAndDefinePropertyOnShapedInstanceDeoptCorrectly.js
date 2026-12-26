/*---
description: jint ConstructorShapeEligibilityTests::DeleteAndDefinePropertyOnShapedInstanceDeoptCorrectly
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function T() { this.a = 1; this.b = 2; } var t0a = new T(); var t0b = new T(); var t = new T();
;
delete t.a;
;
checkEval('a' in t, "false");
checkEval(t.b, "2");
checkEval(Object.keys(t).join(','), "b");
var u = new T(); Object.defineProperty(u, 'b', { enumerable: false });
;
checkEval(u.b, "2");
checkEval(Object.keys(u).join(','), "a");
var v = new T(); Object.defineProperty(v, 'a', { get: function () { return 99; } });
;
checkEval(v.a, "99");

;__ce.end(undefined);
