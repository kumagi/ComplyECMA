/*---
description: js_interpreter regex_system::patterns_complexes
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\d+/
;
checkEval(/[a-z]+/i, "/[a-z]+/i");
checkEval(/^start.*end$/gm, "/^start.*end$/gm");

;__ce.end(undefined);
