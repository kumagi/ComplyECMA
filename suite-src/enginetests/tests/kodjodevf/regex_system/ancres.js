/*---
description: js_interpreter regex_system::ancres
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
/^hello/.test("hello world")
;
checkEval(/^hello/.test("say hello"), "false");
checkEval(/world$/.test("hello world"), "true");
checkEval(/world$/.test("world peace"), "false");

;__ce.end(undefined);
