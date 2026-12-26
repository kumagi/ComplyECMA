/*---
description: js_interpreter spread_in_calls::object_method_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {
          sum: function(...nums) {
            return nums.reduce((a, b) => a + b, 0);
          }
        };
        const numbers = [10, 20, 30];
        checkEval(obj.sum(...numbers), "60");
      

;__ce.end(undefined);
