/*---
description: js_interpreter set::Basic_Set_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet = new Set()
;
globalSet.add("a")
;
globalSet.add("b")
;
globalSet.add("c")
;
checkEval(globalSet.size, "3");
checkEval(globalSet.has("a"), "true");
checkEval(globalSet.has("b"), "true");
checkEval(globalSet.has("d"), "false");

;__ce.end(undefined);
