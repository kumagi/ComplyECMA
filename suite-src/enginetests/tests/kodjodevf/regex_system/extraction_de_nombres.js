/*---
description: js_interpreter regex_system::extraction_de_nombres
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval("Prix: 123.45€".match(/\d+\.\d+/)[0], "123.45");

;__ce.end(undefined);
