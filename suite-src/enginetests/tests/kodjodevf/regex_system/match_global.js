/*---
description: js_interpreter regex_system::match_global
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"Hello World".match(/o/g)
;
checkEval("Hello World".match(/[a-z]/g), "e,l,l,o,o,r,l,d");

;__ce.end(undefined);
