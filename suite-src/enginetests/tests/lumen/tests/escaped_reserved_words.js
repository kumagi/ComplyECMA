/*---
description: lumen tests::escaped_reserved_words
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o={break:1}; o.\u0062reak
;
var o={x:5}; o.return=9; checkEval(o.return, "9");
var \u0041bc = 7; checkEval(Abc, "7");

;__ce.end(undefined);
