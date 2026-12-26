/*---
description: js_interpreter es2019_features::should_allow_catch_without_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let result = 'start';
        try {
          throw new Error('test');
        } catch {
          result = 'caught';
        }
        checkEval(result, "caught");
      

;__ce.end(undefined);
