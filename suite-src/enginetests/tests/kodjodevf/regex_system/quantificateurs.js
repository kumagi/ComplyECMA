/*---
description: js_interpreter regex_system::quantificateurs
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/\d{3}/.test("123")
;
checkEval(/\d{3}/.test("12"), "false");
checkEval(/\d{2,4}/.test("123"), "true");

;__ce.end(undefined);
