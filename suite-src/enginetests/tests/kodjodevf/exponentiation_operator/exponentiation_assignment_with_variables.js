/*---
description: js_interpreter exponentiation_operator::exponentiation_assignment_with_variables
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let base = 5;
        let exp = 2;
        base **= exp;
        checkEval(base, "25");
      

;__ce.end(undefined);
