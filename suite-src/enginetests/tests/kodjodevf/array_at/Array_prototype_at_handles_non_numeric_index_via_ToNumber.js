/*---
description: js_interpreter array_at::Array_prototype_at_handles_non_numeric_index_via_ToNumber
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([1, 2, 3].at("invalid"), "1");

;__ce.end(undefined);
