/*---
description: njs unit::Function_nesting_depth_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var gen = (function(){             var s = 0;            return { inc: function() {s++},                     s: function() {return s} };});var o1 = gen(); var o2 = gen();checkEval([o1.s(),o2.s(),o1.inc(),o1.s(),o2.s(),o2.inc(),o1.s(),o2.s()], "0,0,,1,0,,1,1");

;__ce.end(undefined);
