/*---
description: js_interpreter es2020_features::should_return_left_operand_if_not_null_or_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = 42;
          const result = value ?? 'default';
          checkEval(result, "42");
        

;__ce.end(undefined);
