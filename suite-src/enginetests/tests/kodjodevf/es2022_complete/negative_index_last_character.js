/*---
description: js_interpreter es2022_complete::negative_index_last_character
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("hello".at(-1), "o");

;__ce.end(undefined);
