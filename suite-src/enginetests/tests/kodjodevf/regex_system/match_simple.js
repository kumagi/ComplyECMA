/*---
description: js_interpreter regex_system::match_simple
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"Hello World".match(/o/)
;
checkEval("Hello World".match(/xyz/), "null");

;__ce.end(undefined);
