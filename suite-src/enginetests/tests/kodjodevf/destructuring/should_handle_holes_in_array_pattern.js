/*---
description: js_interpreter destructuring::should_handle_holes_in_array_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [1, 2, 3, 4];
;
[a, , c] = arr;
;
checkEval(a, "1");
checkEval(c, "3");

;__ce.end(undefined);
