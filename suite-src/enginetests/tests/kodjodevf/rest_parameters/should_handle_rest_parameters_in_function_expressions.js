/*---
description: js_interpreter rest_parameters::should_handle_rest_parameters_in_function_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const collect = function(...items) {
          return items.join("-");
        };
;
checkEval(collect(), "");
checkEval(collect("a"), "a");
checkEval(collect("a", "b", "c"), "a-b-c");

;__ce.end(undefined);
