/*---
description: lumen tests::primitive_wrappers
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof new Number(5)
;
checkEval(typeof Object(5), "object");
checkEval(typeof new Boolean(true), "object");
checkEval(typeof new String('x'), "object");
checkEval(typeof Object('s'), "object");
checkEval(new Number(5) + 1, "6");
checkEval(new String('abc').length, "3");
checkEval(new String('abc')[1], "b");
checkEval(new String('hi').toUpperCase(), "HI");
checkEval(new Boolean(false).valueOf(), "false");
var o=new Number(7); checkEval(o instanceof Number, "true");
checkEval(typeof Number(5), "number");

;__ce.end(undefined);
