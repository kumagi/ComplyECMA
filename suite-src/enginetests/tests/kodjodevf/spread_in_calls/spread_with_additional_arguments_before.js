/*---
description: js_interpreter spread_in_calls::spread_with_additional_arguments_before
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function sum(a, b, c, d) {
          return a + b + c + d;
        }
        const numbers = [2, 3];
        checkEval(sum(1, ...numbers, 4), "10");
      

;__ce.end(undefined);
