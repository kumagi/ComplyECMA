/*---
description: js_interpreter json_formal::should_stringify_primitive_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(42)
;
checkEval(JSON.stringify("hello"), "\"hello\"");
checkEval(JSON.stringify(true), "true");
checkEval(JSON.stringify(false), "false");
checkEval(JSON.stringify(null), "null");

;__ce.end(undefined);
