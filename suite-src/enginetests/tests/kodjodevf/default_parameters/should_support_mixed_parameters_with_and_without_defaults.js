/*---
description: js_interpreter default_parameters::should_support_mixed_parameters_with_and_without_defaults
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function test(a, b = 10, c) {
          return a + b + c;
        }
;
checkEval(test(1, 2, 3), "6");

;__ce.end(undefined);
