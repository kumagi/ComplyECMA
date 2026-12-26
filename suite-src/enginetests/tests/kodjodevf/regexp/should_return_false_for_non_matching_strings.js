/*---
description: js_interpreter regexp::should_return_false_for_non_matching_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("hello")
;
checkEval(regex.test("goodbye"), "false");

;__ce.end(undefined);
