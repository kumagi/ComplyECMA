/*---
description: js_interpreter regex_system::flag_case_insensitive_i
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/HELLO/i.test("hello")
;
checkEval(/hello/.test("HELLO"), "false");

;__ce.end(undefined);
