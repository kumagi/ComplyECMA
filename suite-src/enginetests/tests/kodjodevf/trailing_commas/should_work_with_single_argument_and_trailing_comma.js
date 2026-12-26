/*---
description: js_interpreter trailing_commas::should_work_with_single_argument_and_trailing_comma
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function square(x) {
            return x * x;
          }
          checkEval(square(9,), "81");
        

;__ce.end(undefined);
