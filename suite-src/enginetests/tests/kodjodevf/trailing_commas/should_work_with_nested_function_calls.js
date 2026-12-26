/*---
description: js_interpreter trailing_commas::should_work_with_nested_function_calls
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function add(a, b) {
            return a + b;
          }
          function multiply(x, y) {
            return x * y;
          }
          checkEval(multiply(add(1, 2,), add(3, 4,),), "21");
        

;__ce.end(undefined);
