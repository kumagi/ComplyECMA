/*---
description: js_interpreter es2020_features::should_treat_empty_string_as_valid_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = '';
          const result = value ?? 'default';
          checkEval(result, "");
        

;__ce.end(undefined);
