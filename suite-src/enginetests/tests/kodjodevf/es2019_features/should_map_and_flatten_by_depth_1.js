/*---
description: js_interpreter es2019_features::should_map_and_flatten_by_depth_1
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const result = arr.flatMap(x => [x, x * 2]);
          checkEval(JSON.stringify(result), "[1,2,2,4,3,6]");
        

;__ce.end(undefined);
