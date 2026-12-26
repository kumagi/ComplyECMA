/*---
description: js_interpreter destructuring::should_destructure_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
[x, y, z] = "abc";
;
checkEval(x, "a");
checkEval(y, "b");
checkEval(z, "c");

;__ce.end(undefined);
