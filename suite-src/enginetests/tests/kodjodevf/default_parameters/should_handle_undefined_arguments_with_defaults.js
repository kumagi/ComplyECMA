/*---
description: js_interpreter default_parameters::should_handle_undefined_arguments_with_defaults
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function test(a = "default") {
          return a;
        }
;
checkEval(test(undefined), "default");
checkEval(test(), "default");

;__ce.end(undefined);
