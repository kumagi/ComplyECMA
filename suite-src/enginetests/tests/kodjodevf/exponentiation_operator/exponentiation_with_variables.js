/*---
description: js_interpreter exponentiation_operator::exponentiation_with_variables
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const base = 5;
        const exp = 2;
        const result = base ** exp;
        checkEval(result, "25");
      

;__ce.end(undefined);
