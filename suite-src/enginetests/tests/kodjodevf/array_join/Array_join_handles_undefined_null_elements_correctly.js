/*---
description: js_interpreter array_join::Array_join_handles_undefined_null_elements_correctly
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Array(3).join("0")
;
checkEval([undefined, undefined, undefined].join("0"), "00");
checkEval([null, null, null].join("0"), "00");
checkEval([1, undefined, 3, null].join("-"), "1--3-");
checkEval([1, undefined, 3].join(), "1,,3");

;__ce.end(undefined);
