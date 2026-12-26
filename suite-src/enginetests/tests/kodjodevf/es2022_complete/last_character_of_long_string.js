/*---
description: js_interpreter es2022_complete::last_character_of_long_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("abcdefghijk".at(-1), "k");

;__ce.end(undefined);
