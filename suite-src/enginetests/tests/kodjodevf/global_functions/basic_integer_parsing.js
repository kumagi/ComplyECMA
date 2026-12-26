/*---
description: js_interpreter global_functions::basic_integer_parsing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseInt("123")
;
checkEval(parseInt("123.45"), "123");
checkEval(parseInt("123abc"), "123");

;__ce.end(undefined);
