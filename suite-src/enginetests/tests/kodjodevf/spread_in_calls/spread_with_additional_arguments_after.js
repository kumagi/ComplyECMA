/*---
description: js_interpreter spread_in_calls::spread_with_additional_arguments_after
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function sum(a, b, c, d) {
          return a + b + c + d;
        }
        const numbers = [1, 2];
        checkEval(sum(...numbers, 3, 4), "10");
      

;__ce.end(undefined);
