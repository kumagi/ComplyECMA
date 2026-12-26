/*---
description: js_interpreter trailing_commas::should_work_with_multiple_parameters_and_trailing_comma
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function sum(a, b, c,) {
            return a + b + c;
          }
          checkEval(sum(1, 2, 3), "6");
        

;__ce.end(undefined);
