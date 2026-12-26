/*---
description: js_interpreter regexp::should_handle_regex_with_dots
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("a.b")
;
checkEval(regex.test("axb"), "true");

;__ce.end(undefined);
