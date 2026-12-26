/*---
description: js_interpreter trailing_commas::should_keep_named_function_expression_binding_immutable_in_s
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fn = function inner() {
            inner = 1;
            return inner === fn;
          };
          fn();
;
          const add = (a, b,) => a + b;
          checkEval(add(10, 20), "30");
        

;__ce.end(undefined);
