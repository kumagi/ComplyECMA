/*---
description: js_interpreter trailing_commas::should_work_in_higher_order_functions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function apply(fn, a, b,) {
            return fn(a, b);
          }
          function multiply(x, y) {
            return x * y;
          }
          checkEval(apply(multiply, 4, 5,), "20");
        

;__ce.end(undefined);
