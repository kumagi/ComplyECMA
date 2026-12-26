/*---
description: js_interpreter destructuring::should_not_throw_error_for_non_object_destructuring_numbers_
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x, y; checkEval(({x, y} = 42), "42");

;__ce.end(undefined);
