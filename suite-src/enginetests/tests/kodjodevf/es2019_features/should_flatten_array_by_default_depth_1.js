/*---
description: js_interpreter es2019_features::should_flatten_array_by_default_depth_1
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, [3, 4]];
          const result = arr.flat();
          checkEval(JSON.stringify(result), "[1,2,3,4]");
        

;__ce.end(undefined);
