/*---
description: js_interpreter json_formal::should_handle_empty_objects_and_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify({})
;
checkEval(JSON.stringify([]), "[]");
JSON.parse("{}")
;
JSON.parse("[]")
;
checkEval(JSON.parse("[]").length, "0");

;__ce.end(undefined);
