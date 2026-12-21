/*---
description: lumen tests::statement_completion_values
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
String(eval('1; var x;'))
;
String(eval('1; void 0;'))
;
String(eval('var x'))
;
String(eval('1; for (;false;) {}'))
;
String(eval('1; if (true) {}'))
;
String(eval('1; if (false) 2;'))
;
String(eval('1; while (false) {}'))
;
checkEval(String(eval('for (var r = true; r; r = false) { 3; }')), "3");
checkEval(String(eval('if (true) 2;')), "2");
checkEval(String(eval('switch (1) { case 1: 4; }')), "4");
String(eval('5; switch (1) { case 1: break; }'))
;
checkEval(String(eval('try { 6; } finally {}')), "6");
checkEval(String(eval('7; try { } catch (e) {}')), "undefined");

;__ce.end(undefined);
