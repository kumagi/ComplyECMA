/*---
description: js_interpreter destructuring::should_handle_missing_elements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [1, 2];
;
[x, y, z] = arr;
;
checkEval(x, "1");
checkEval(y, "2");
checkEval(z, "undefined");

;__ce.end(undefined);
