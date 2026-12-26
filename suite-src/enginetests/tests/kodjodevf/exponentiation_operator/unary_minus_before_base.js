/*---
description: js_interpreter exponentiation_operator::unary_minus_before_base
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = (-2) ** 4;
        checkEval(result, "16");
      

;__ce.end(undefined);
