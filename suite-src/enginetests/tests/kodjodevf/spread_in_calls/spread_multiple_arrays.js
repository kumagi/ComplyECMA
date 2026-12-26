/*---
description: js_interpreter spread_in_calls::spread_multiple_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function sum(a, b, c, d, e, f) {
          return a + b + c + d + e + f;
        }
        const arr1 = [1, 2];
        const arr2 = [3, 4];
        const arr3 = [5, 6];
        checkEval(sum(...arr1, ...arr2, ...arr3), "21");
      

;__ce.end(undefined);
