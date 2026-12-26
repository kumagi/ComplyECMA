/*---
description: js_interpreter exponentiation_operator::right_associativity_with_parentheses
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = (2 ** 3) ** 2;
        checkEval(result, "64");
      

;__ce.end(undefined);
