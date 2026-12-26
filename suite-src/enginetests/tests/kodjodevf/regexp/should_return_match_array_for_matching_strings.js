/*---
description: js_interpreter regexp::should_return_match_array_for_matching_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var regex = new RegExp("hello", "i")
;
var result = regex.exec("Hello World")
;
checkEval(result[0], "Hello");
checkEval(result.index, "0");
checkEval(result.input, "Hello World");

;__ce.end(undefined);
