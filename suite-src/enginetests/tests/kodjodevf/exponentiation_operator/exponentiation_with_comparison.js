/*---
description: js_interpreter exponentiation_operator::exponentiation_with_comparison
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 2 ** 3 > 5;
        checkEval(result, "true");
      

;__ce.end(undefined);
