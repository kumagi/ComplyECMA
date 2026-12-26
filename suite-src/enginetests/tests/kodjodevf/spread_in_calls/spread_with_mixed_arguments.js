/*---
description: js_interpreter spread_in_calls::spread_with_mixed_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function concat(a, b, c, d, e) {
          return '' + a + b + c + d + e;
        }
        const arr1 = ['b', 'c'];
        const arr2 = ['e'];
        checkEval(concat('a', ...arr1, 'd', ...arr2), "abcde");
      

;__ce.end(undefined);
