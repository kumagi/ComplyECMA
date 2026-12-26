/*---
description: js_interpreter regex_system::replace_global
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
"Hello World".replace(/o/g, "X")
;
checkEval("Hello World".replace(/[a-z]/g, "X"), "HXXXX WXXXX");

;__ce.end(undefined);
