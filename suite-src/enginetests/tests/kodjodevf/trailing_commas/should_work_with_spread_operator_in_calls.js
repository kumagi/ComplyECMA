/*---
description: js_interpreter trailing_commas::should_work_with_spread_operator_in_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function sum(a, b, c) {
            return a + b + c;
          }
          const numbers = [1, 2, 3];
          checkEval(sum(...numbers,), "6");
        

;__ce.end(undefined);
