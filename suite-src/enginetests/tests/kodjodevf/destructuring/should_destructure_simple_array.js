/*---
description: js_interpreter destructuring::should_destructure_simple_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [1, 2, 3];
;
[a, b, c] = arr;
;
checkEval(a, "1");
checkEval(b, "2");
checkEval(c, "3");

;__ce.end(undefined);
