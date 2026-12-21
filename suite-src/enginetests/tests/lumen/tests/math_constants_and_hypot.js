/*---
description: lumen tests::math_constants_and_hypot
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof Math.LOG2E + ',' + typeof Math.LOG10E + ',' + typeof Math.SQRT1_2
;
var d=Object.getOwnPropertyDescriptor(Math,'PI'); checkEval([d.writable,d.enumerable,d.configurable].join(','), "false,false,false");
Math.PI = 3; checkEval(Math.PI === 3, "false");
checkEval(Math[Symbol.toStringTag], "Math");
checkEval(Math.hypot(Infinity, NaN), "Infinity");
checkEval(Math.hypot(3, 4), "5");
checkEval(Number.isNaN(Math.hypot(NaN, 2)), "true");

;__ce.end(undefined);
