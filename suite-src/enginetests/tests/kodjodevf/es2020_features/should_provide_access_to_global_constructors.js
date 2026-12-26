/*---
description: js_interpreter es2020_features::should_provide_access_to_global_constructors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = new globalThis.Array(1, 2, 3);
          checkEval(arr.length, "3");
        

;__ce.end(undefined);
