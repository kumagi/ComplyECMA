/*---
description: js_interpreter exponentiation_operator::exponentiation_with_Math_pow_comparison
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const a = 2 ** 10;
        const b = Math.pow(2, 10);
        checkEval(a === b, "true");
      

;__ce.end(undefined);
