/*---
description: js_interpreter destructuring::should_destructure_array_containing_objects
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var arr = [{x: 1, y: 2}, {x: 3, y: 4}];
;
[{x: a, y: b}, {x: c, y: d}] = arr;
;
checkEval(a, "1");
checkEval(b, "2");
checkEval(c, "3");
checkEval(d, "4");

;__ce.end(undefined);
