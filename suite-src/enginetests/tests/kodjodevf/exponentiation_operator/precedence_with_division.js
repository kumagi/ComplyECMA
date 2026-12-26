/*---
description: js_interpreter exponentiation_operator::precedence_with_division
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 100 / 2 ** 2;
        checkEval(result, "25");
      

;__ce.end(undefined);
