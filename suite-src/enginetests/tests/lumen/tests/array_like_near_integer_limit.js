/*---
description: lumen tests::array_like_near_integer_limit
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={length: 2**53-1, '9007199254740990':'x'}; Array.prototype.pop.call(o); o.length
;
var o={length: 2**53-2}; Array.prototype.push.call(o, 1); checkEval(o.length, "9007199254740991");
var o={length: 2**53+2, '9007199254740989':'a','9007199254740990':'b'}; checkEval(Array.prototype.slice.call(o, 9007199254740989).join(','), "a,b");

;__ce.end(undefined);
