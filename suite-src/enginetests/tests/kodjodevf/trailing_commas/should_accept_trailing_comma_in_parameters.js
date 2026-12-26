/*---
description: js_interpreter trailing_commas::should_accept_trailing_comma_in_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function add(a, b,) {
            return a + b;
          }
          checkEval(add(1, 2), "3");
        

;__ce.end(undefined);
