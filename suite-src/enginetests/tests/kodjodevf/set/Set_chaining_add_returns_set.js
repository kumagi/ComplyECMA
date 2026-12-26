/*---
description: js_interpreter set::Set_chaining_add_returns_set
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet9 = new Set()
;
var globalResult = globalSet9.add("a")
;
globalResult
;
checkEval(globalSet9.has("a"), "true");

;__ce.end(undefined);
