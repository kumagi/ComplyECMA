/*---
description: js_interpreter trailing_commas::should_work_without_trailing_comma_backward_compatibility
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function add(a, b) {
            return a + b;
          }
          checkEval(add(1, 2), "3");
        

;__ce.end(undefined);
