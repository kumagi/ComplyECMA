/*---
description: js_interpreter spread_in_calls::class_method_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        class Calculator {
          add(...nums) {
            return nums.reduce((a, b) => a + b, 0);
          }
        }
        const calc = new Calculator();
        const numbers = [5, 10, 15];
        checkEval(calc.add(...numbers), "30");
      

;__ce.end(undefined);
