/*---
description: lumen tests::shorthand_reserved_word
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var {x} = {x:5}; x
;
var o={break:1}; checkEval(o.break, "1");
var {break:b} = {break:7}; checkEval(b, "7");

;__ce.end(undefined);
