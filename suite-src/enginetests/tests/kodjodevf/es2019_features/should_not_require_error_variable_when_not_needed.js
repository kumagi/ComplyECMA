/*---
description: js_interpreter es2019_features::should_not_require_error_variable_when_not_needed
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function parseJSON(str) {
          try {
            return JSON.parse(str);
          } catch {
            return null;
          }
        }
        checkEval(parseJSON('invalid') === null, "true");
      

;__ce.end(undefined);
