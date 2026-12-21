/*---
description: lumen tests::unicode_ident_escapes
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var \u0061 = 5; a
;
var a\u0062c = 7; checkEval(abc, "7");
var \u{61}\u{62} = 9; checkEval(ab, "9");
var obj = {}; obj.\u0078 = 3; checkEval(obj.x, "3");

;__ce.end(undefined);
