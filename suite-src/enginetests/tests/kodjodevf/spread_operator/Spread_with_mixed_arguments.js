/*---
description: js_interpreter spread_operator::Spread_with_mixed_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function test(a, b, c, d) {
            return a + b + c + d;
          }
          
          var arr = [2, 3];
          checkEval(test(1, ...arr, 4), "10");
        

;__ce.end(undefined);
