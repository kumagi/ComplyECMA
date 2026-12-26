/*---
description: js_interpreter set::Set_delete_non_existent_element
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet10 = new Set()
;
globalSet10.add("a")
;
var globalDeleted2 = globalSet10["delete"]("nonexistent")
;
checkEval(globalDeleted2, "false");
checkEval(globalSet10.size, "1");

;__ce.end(undefined);
