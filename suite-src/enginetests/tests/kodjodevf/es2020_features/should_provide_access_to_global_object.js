/*---
description: js_interpreter es2020_features::should_provide_access_to_global_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          globalThis.testVar = 42;
          checkEval(testVar, "42");
        

;__ce.end(undefined);
