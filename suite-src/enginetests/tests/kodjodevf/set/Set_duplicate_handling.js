/*---
description: js_interpreter set::Set_duplicate_handling
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet8 = new Set()
;
globalSet8.add("duplicate")
;
globalSet8.add("duplicate")
;
globalSet8.add("duplicate")
;
checkEval(globalSet8.size, "1");
checkEval(globalSet8.has("duplicate"), "true");

;__ce.end(undefined);
