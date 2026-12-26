/*---
description: js_interpreter exponentiation_operator::right_associativity_complex
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 2 ** 2 ** 3;
        checkEval(result, "256");
      

;__ce.end(undefined);
