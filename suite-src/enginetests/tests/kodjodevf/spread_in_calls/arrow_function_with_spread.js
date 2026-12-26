/*---
description: js_interpreter spread_in_calls::arrow_function_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
        const numbers = [1, 2, 3, 4, 5];
        checkEval(sum(...numbers), "15");
      

;__ce.end(undefined);
