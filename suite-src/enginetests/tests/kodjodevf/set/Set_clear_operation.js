/*---
description: js_interpreter set::Set_clear_operation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet3 = new Set()
;
globalSet3.add("a")
;
globalSet3.add("b")
;
globalSet3["clear"]()
;
checkEval(globalSet3.size, "0");
checkEval(globalSet3.has("a"), "false");

;__ce.end(undefined);
