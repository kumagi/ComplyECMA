/*---
description: lumen tests::break_carries_completion_value
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(eval('while (true) { 1; break; }'))
;
String(eval('2; while (true) { break; }'))
;
checkEval(String(eval('outer: { 3; break outer; }')), "3");
checkEval(String(eval('4; outer: { break outer; }')), "4");
checkEval(String(eval('for (;;) { 5; break; }')), "5");
String(eval('for (;;) { 5; if (true) break; }'))
;
checkEval(String(eval('var i = 0; while (i < 2) { i++; 6; continue; }')), "6");

;__ce.end(undefined);
