/*---
description: js_interpreter exponentiation_operator::basic_exponentiation_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 2;
        x **= 3;
        checkEval(x, "8");
      

;__ce.end(undefined);
