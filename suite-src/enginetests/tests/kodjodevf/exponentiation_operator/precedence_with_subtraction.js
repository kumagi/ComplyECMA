/*---
description: js_interpreter exponentiation_operator::precedence_with_subtraction
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 20 - 2 ** 3;
        checkEval(result, "12");
      

;__ce.end(undefined);
