/*---
description: js_interpreter es2020_features::should_allow_reading_global_variables
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var baz = 'qux';
          checkEval(globalThis.baz, "qux");
        

;__ce.end(undefined);
