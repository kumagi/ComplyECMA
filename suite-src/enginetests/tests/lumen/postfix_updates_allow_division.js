/*---
description: lumen postfix_updates_allow_division
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var c = [0, 0], u = 10; [c[u++/5>>2], u].join(' ')
;
var u = 1; checkEval(u--/2/1, "0.5");
var o = {if: 8}; checkEval(o.if++ / 2, "4");
var x = 0; x
checkEval(++/a/.lastIndex, "1");

;__ce.end(undefined);
