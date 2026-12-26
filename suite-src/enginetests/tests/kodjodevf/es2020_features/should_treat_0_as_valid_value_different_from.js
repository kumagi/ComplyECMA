/*---
description: js_interpreter es2020_features::should_treat_0_as_valid_value_different_from
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = 0;
          const result = value ?? 42;
          checkEval(result, "0");
        

;__ce.end(undefined);
