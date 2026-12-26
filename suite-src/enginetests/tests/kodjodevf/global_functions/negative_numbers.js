/*---
description: js_interpreter global_functions::negative_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseInt("-123")
;
checkEval(parseInt("+123"), "123");

;__ce.end(undefined);
