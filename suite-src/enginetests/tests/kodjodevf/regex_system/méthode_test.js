/*---
description: js_interpreter regex_system::méthode_test
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/hello/i.test("Hello World")
;
checkEval(/hello/i.test("Hi there"), "false");
checkEval(/\d+/.test("abc123def"), "true");
checkEval(/\d+/.test("abcdef"), "false");

;__ce.end(undefined);
