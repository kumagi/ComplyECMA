/*---
description: js_interpreter regexp::should_have_correct_boolean_flag_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("test", "gi")
;
checkEval(regex.global, "true");
checkEval(regex.ignoreCase, "true");
checkEval(regex.multiline, "false");

;__ce.end(undefined);
