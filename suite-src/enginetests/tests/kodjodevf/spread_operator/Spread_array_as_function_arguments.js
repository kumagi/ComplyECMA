/*---
description: js_interpreter spread_operator::Spread_array_as_function_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function sum(a, b, c) {
            return a + b + c;
          }
          
          var numbers = [1, 2, 3];
          checkEval(sum(...numbers), "6");
        

;__ce.end(undefined);
