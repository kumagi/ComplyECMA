/*---
description: js_interpreter json_formal::should_parse_primitive_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.parse("42")
;
checkEval(JSON.parse('"hello"'), "hello");
checkEval(JSON.parse("true"), "true");
checkEval(JSON.parse("false"), "false");

;__ce.end(undefined);
