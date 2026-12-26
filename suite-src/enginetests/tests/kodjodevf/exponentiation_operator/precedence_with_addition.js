/*---
description: js_interpreter exponentiation_operator::precedence_with_addition
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 2 + 3 ** 2;
        checkEval(result, "11");
      

;__ce.end(undefined);
