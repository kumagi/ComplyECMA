/*---
description: js_interpreter array_at::Array_prototype_at_works_when_no_argument_provided
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([1, 2, 3].at(), "1");

;__ce.end(undefined);
