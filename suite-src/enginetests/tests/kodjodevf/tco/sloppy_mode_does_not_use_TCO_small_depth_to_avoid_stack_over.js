/*---
description: js_interpreter tco::sloppy_mode_does_not_use_TCO_small_depth_to_avoid_stack_over
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function f(n) {
            if (n === 0) return "done";
            return f(n - 1);
          }
          f(100);
;
          "use strict";
          function sum(n) {
            if (n === 0) return 0;
            return sum(n - 1) + n;
          }
          checkEval(sum(100), "5050");
        

;__ce.end(undefined);
