/*---
description: js_interpreter json_formal::should_stringify_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(JSON.stringify([1, 2, 3]), "[1,2,3]");

;__ce.end(undefined);
