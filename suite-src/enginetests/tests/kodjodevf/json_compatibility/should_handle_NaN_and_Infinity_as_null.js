/*---
description: js_interpreter json_compatibility::should_handle_NaN_and_Infinity_as_null
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify(NaN)
;
checkEval(JSON.stringify(Infinity), "null");
checkEval(JSON.stringify(-Infinity), "null");

;__ce.end(undefined);
