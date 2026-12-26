/*---
description: js_interpreter assignment_operators::boolean_in_arithmetic_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var x = 10;
          x += true; // true coerces to 1
          checkEval(x, "11");
        

;__ce.end(undefined);
