/*---
description: js_interpreter global_functions::hex_auto_detection
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseInt("0xff")
;
checkEval(parseInt("0x10"), "16");

;__ce.end(undefined);
