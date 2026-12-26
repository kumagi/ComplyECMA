/*---
description: js_interpreter set::Set_with_object_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet4 = new Set()
;
var globalKey1 = {}
;
var globalKey2 = {name: "test"}
;
globalSet4.add(globalKey1)
;
globalSet4.add(globalKey2)
;
checkEval(globalSet4.has(globalKey1), "true");
checkEval(globalSet4.has(globalKey2), "true");
checkEval(globalSet4.size, "2");

;__ce.end(undefined);
