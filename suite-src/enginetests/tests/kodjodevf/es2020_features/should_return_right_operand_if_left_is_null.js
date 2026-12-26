/*---
description: js_interpreter es2020_features::should_return_right_operand_if_left_is_null
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = null;
          const result = value ?? 'default';
          checkEval(result, "default");
        

;__ce.end(undefined);
