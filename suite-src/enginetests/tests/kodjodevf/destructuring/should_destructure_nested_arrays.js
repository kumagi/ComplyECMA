/*---
description: js_interpreter destructuring::should_destructure_nested_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [1, [2, 3], 4];
;
[a, [b, c], d] = arr;
;
checkEval(a, "1");
checkEval(b, "2");
checkEval(c, "3");
checkEval(d, "4");

;__ce.end(undefined);
