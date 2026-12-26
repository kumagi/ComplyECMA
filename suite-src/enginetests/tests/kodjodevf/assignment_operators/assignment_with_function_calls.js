/*---
description: js_interpreter assignment_operators::assignment_with_function_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function getValue() {
            return 5;
          }
          var x = 10;
          x += getValue() * 2;
          checkEval(x, "20");
        

;__ce.end(undefined);
