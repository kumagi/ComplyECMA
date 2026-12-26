/*---
description: js_interpreter trailing_commas::should_work_with_named_function_expression
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const factorial = function fact(n,) {
            if (n <= 1) return 1;
            return n * fact(n - 1);
          };
          checkEval(factorial(5), "120");
        

;__ce.end(undefined);
