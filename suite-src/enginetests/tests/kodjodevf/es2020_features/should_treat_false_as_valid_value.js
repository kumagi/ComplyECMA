/*---
description: js_interpreter es2020_features::should_treat_false_as_valid_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = false;
          const result = value ?? true;
          checkEval(result, "false");
        

;__ce.end(undefined);
