/*---
description: js_interpreter exponentiation_operator::unary_minus_after_exponent
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 2 ** -2;
        checkEval(result, "0.25");
      

;__ce.end(undefined);
