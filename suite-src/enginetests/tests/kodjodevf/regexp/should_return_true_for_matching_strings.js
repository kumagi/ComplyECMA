/*---
description: js_interpreter regexp::should_return_true_for_matching_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("hello", "i")
;
checkEval(regex.test("Hello World"), "true");

;__ce.end(undefined);
