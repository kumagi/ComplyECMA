/*---
description: js_interpreter regexp::should_ignore_case_with_i_flag
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("hello", "i")
;
checkEval(regex.test("HELLO"), "true");

;__ce.end(undefined);
