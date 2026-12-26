/*---
description: js_interpreter trailing_commas::should_accept_trailing_comma_in_function_expression
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const multiply = function(x, y,) {
            return x * y;
          };
          checkEval(multiply(3, 4), "12");
        

;__ce.end(undefined);
