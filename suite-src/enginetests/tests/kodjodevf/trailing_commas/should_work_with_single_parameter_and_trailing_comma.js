/*---
description: js_interpreter trailing_commas::should_work_with_single_parameter_and_trailing_comma
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function double(x,) {
            return x * 2;
          }
          checkEval(double(5), "10");
        

;__ce.end(undefined);
