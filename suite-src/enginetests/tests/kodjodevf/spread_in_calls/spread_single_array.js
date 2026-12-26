/*---
description: js_interpreter spread_in_calls::spread_single_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function sum(a, b, c) {
          return a + b + c;
        }
        const numbers = [1, 2, 3];
        checkEval(sum(...numbers), "6");
      

;__ce.end(undefined);
