/*---
description: js_interpreter global_functions::scientific_notation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
parseFloat("1e2")
;
checkEval(parseFloat("1.5e2"), "150");
checkEval(parseFloat("1e-2"), "0.01");

;__ce.end(undefined);
