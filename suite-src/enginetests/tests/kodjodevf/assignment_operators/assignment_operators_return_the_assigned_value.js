/*---
description: js_interpreter assignment_operators::assignment_operators_return_the_assigned_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var x = 10;
          var y = (x += 5); // Should return 15
          checkEval(y, "15");
        

;__ce.end(undefined);
