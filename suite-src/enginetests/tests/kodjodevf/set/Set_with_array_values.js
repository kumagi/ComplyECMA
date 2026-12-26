/*---
description: js_interpreter set::Set_with_array_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet5 = new Set()
;
var globalArr1 = [1, 2, 3]
;
var globalArr2 = ["a", "b"]
;
globalSet5.add(globalArr1)
;
globalSet5.add(globalArr2)
;
checkEval(globalSet5.has(globalArr1), "true");
checkEval(globalSet5.has(globalArr2), "true");
checkEval(globalSet5.size, "2");

;__ce.end(undefined);
