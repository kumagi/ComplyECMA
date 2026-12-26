/*---
description: js_interpreter rest_parameters::should_allow_rest_parameter_to_be_empty_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function testRest(a, ...rest) {
          return rest;
        }
;
checkEval(testRest(1), "");

;__ce.end(undefined);
