/*---
description: js_interpreter trailing_commas::should_accept_trailing_comma_in_function_call
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function multiply(x, y) {
            return x * y;
          }
          checkEval(multiply(6, 7,), "42");
        

;__ce.end(undefined);
