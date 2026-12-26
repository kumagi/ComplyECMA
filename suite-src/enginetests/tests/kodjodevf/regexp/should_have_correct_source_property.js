/*---
description: js_interpreter regexp::should_have_correct_source_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("test")
;
checkEval(regex.source, "test");

;__ce.end(undefined);
