/*---
description: js_interpreter regexp::should_handle_special_regex_characters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("\\d+")
;
checkEval(regex.test("123"), "true");

;__ce.end(undefined);
