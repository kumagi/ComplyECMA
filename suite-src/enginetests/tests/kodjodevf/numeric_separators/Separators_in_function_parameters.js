/*---
description: js_interpreter numeric_separators::Separators_in_function_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function calculate(a, b) {
            return a + b;
          }
          checkEval(calculate(1_000, 2_000), "3000");
        

;__ce.end(undefined);
