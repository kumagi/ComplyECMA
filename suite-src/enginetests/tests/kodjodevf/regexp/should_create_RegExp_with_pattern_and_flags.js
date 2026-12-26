/*---
description: js_interpreter regexp::should_create_RegExp_with_pattern_and_flags
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new RegExp("hello", "gi"), "/hello/gi");

;__ce.end(undefined);
