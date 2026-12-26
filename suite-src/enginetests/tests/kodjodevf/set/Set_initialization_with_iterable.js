/*---
description: js_interpreter set::Set_initialization_with_iterable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var globalSet7 = new Set(["key1", "key2", 42])
;
checkEval(globalSet7.has("key1"), "true");
checkEval(globalSet7.has("key2"), "true");
checkEval(globalSet7.has(42), "true");
checkEval(globalSet7.size, "3");

;__ce.end(undefined);
