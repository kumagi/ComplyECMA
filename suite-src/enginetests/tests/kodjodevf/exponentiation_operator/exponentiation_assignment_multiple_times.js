/*---
description: js_interpreter exponentiation_operator::exponentiation_assignment_multiple_times
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 2;
        x **= 2;
        x **= 2;
        checkEval(x, "16");
      

;__ce.end(undefined);
