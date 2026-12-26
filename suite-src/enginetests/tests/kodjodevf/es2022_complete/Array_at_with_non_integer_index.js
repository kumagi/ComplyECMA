/*---
description: js_interpreter es2022_complete::Array_at_with_non_integer_index
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([1, 2, 3].at(1.7), "2");

;__ce.end(undefined);
