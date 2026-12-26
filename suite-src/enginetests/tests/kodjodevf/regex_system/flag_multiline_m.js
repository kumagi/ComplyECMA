/*---
description: js_interpreter regex_system::flag_multiline_m
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/^line/m.test("first\nline"), "true");

;__ce.end(undefined);
