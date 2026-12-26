/*---
description: js_interpreter trailing_commas::should_work_with_empty_parameter_list_no_comma
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function noParams() {
            return 42;
          }
          checkEval(noParams(), "42");
        

;__ce.end(undefined);
