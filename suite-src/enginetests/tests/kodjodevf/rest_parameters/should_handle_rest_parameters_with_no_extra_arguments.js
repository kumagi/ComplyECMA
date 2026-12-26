/*---
description: js_interpreter rest_parameters::should_handle_rest_parameters_with_no_extra_arguments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function onlyRest(...args) {
          return args.length;
        }
;
checkEval(onlyRest(), "0");
checkEval(onlyRest(1), "1");
checkEval(onlyRest(1, 2, 3), "3");

;__ce.end(undefined);
