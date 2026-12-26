/*---
description: js_interpreter spread_in_calls::spread_in_nested_function_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function outer(a, b, c) {
          function inner(x, y, z) {
            return x + y + z;
          }
          return inner(...[a, b, c]);
        }
        checkEval(outer(1, 2, 3), "6");
      

;__ce.end(undefined);
