/*---
description: js_interpreter trailing_commas::should_work_with_multiple_arguments_and_trailing_comma
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function sum(a, b, c) {
            return a + b + c;
          }
          checkEval(sum(10, 20, 30,), "60");
        

;__ce.end(undefined);
