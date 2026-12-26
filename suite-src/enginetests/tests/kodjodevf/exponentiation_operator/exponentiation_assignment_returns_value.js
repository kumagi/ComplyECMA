/*---
description: js_interpreter exponentiation_operator::exponentiation_assignment_returns_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 2;
        const result = (x **= 3);
        checkEval(result, "8");
      

;__ce.end(undefined);
