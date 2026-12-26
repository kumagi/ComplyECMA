/*---
description: js_interpreter exponentiation_operator::1_to_any_power_is_1
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 1 ** 999999;
        checkEval(result, "1");
      

;__ce.end(undefined);
