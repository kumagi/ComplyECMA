/*---
description: js_interpreter exponentiation_operator::exponentiation_in_arrow_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const power = (base, exp) => base ** exp;
        checkEval(power(2, 8), "256");
      

;__ce.end(undefined);
