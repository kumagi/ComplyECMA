/*---
description: js_interpreter exponentiation_operator::Infinity_to_zero_power
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = Infinity ** 0;
        checkEval(result, "1");
      

;__ce.end(undefined);
