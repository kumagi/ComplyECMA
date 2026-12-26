/*---
description: js_interpreter global_functions::valid_numbers_return_false
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
isNaN(123)
;
checkEval(isNaN("123"), "false");
checkEval(isNaN(123.45), "false");
checkEval(isNaN(Infinity), "false");

;__ce.end(undefined);
