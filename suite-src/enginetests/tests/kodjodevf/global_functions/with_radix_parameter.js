/*---
description: js_interpreter global_functions::with_radix_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseInt("10", 2)
;
checkEval(parseInt("10", 8), "8");
checkEval(parseInt("10", 16), "16");
checkEval(parseInt("ff", 16), "255");

;__ce.end(undefined);
