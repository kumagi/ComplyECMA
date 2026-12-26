/*---
description: js_interpreter global_functions::basic_float_parsing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseFloat("123.45")
;
checkEval(parseFloat("123"), "123");
checkEval(parseFloat("123.45abc"), "123.45");

;__ce.end(undefined);
