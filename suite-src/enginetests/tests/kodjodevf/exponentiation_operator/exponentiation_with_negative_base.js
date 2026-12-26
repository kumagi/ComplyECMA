/*---
description: js_interpreter exponentiation_operator::exponentiation_with_negative_base
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = (-2) ** 3;
        checkEval(result, "-8");
      

;__ce.end(undefined);
