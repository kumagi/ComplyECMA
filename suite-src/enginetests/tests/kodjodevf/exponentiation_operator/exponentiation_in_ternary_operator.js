/*---
description: js_interpreter exponentiation_operator::exponentiation_in_ternary_operator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const x = 5;
        const result = x > 3 ? 2 ** x : x ** 2;
        checkEval(result, "32");
      

;__ce.end(undefined);
