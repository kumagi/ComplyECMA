/*---
description: lumen tests::array_mutators_on_primitive_this_are_generic
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(Array.prototype.push.call(true, 1))
;
String(Array.prototype.pop.call(true))
;
String(Array.prototype.shift.call(true))
;
checkEval(String(Array.prototype.unshift.call(true, 1)), "1");
checkEval(Array.prototype.splice.call(true, 0, 0).length.toString(), "0");
var a=[1,2];a.push(3);checkEval(a.join(','), "1,2,3");
var a=[1,2,3];a.splice(1,1);checkEval(a.join(','), "1,3");

;__ce.end(undefined);
