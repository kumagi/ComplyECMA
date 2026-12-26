/*---
description: js_interpreter regex_system::replace_simple
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"Hello World".replace(/o/, "X")
;
checkEval("Hello World".replace(/xyz/, "X"), "Hello World");

;__ce.end(undefined);
