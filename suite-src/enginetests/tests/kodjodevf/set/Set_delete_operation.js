/*---
description: js_interpreter set::Set_delete_operation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet2 = new Set()
;
globalSet2.add("x")
;
globalSet2.add("y")
;
var globalDeleted = globalSet2["delete"]("x")
;
checkEval(globalDeleted, "true");
checkEval(globalSet2.has("x"), "false");
checkEval(globalSet2.size, "1");

;__ce.end(undefined);
