/*---
description: js_interpreter assignment_operators::null_in_arithmetic_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var x = 5;
          x += null; // null coerces to 0
          checkEval(x, "5");
        

;__ce.end(undefined);
