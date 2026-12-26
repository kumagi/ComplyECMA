/*---
description: js_interpreter regexp::should_respect_case_sensitivity
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("hello")
;
checkEval(regex.test("Hello"), "false");

;__ce.end(undefined);
