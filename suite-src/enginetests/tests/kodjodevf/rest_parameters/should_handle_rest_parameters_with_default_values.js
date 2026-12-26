/*---
description: js_interpreter rest_parameters::should_handle_rest_parameters_with_default_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function mix(a = 10, b = 20, ...rest) {
          return a + "," + b + "," + rest.length;
        }
;
checkEval(mix(), "10,20,0");
checkEval(mix(1), "1,20,0");
checkEval(mix(1, 2), "1,2,0");
checkEval(mix(1, 2, 3, 4), "1,2,2");

;__ce.end(undefined);
