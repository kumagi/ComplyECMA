/*---
description: js_interpreter regex_system::classes_de_caractères
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/[A-Z]/.test("Hello")
;
checkEval(/[a-z]/.test("HELLO"), "false");
checkEval(/[0-9]/.test("Hello123"), "true");

;__ce.end(undefined);
