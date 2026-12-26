/*---
description: js_interpreter regexp::should_handle_global_flag_with_test
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("a", "g")
;
checkEval(regex.test("aaa"), "true");
checkEval(regex.test("aaa"), "true");

;__ce.end(undefined);
