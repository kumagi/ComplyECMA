/*---
description: lumen tests::function_constructor
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var f = new Function('a','b','return a+b'); f(2,3)
;
var f = Function('return 42'); checkEval(f(), "42");
typeof Function
;
checkEval((function(){}) instanceof Function, "true");
checkEval(Function.prototype.call ? 'yes' : 'no', "yes");

;__ce.end(undefined);
