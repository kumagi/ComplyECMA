/*---
description: js_interpreter assignment_operators::chained_assignment_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var x = 10;
          x += 5;  // x = 15
          x *= 2;  // x = 30
          x -= 10; // x = 20
          x /= 4;  // x = 5
          x %= 3;  // x = 2
          checkEval(x, "2");
        

;__ce.end(undefined);
