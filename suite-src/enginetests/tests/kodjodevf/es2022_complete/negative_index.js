/*---
description: js_interpreter es2022_complete::negative_index
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval([1, 2, 3].at(-1), "3");

;__ce.end(undefined);
