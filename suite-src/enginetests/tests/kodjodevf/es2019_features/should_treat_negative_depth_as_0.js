/*---
description: js_interpreter es2019_features::should_treat_negative_depth_as_0
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, [2, 3]];
          const result = arr.flat(-1);
          checkEval(JSON.stringify(result), "[1,[2,3]]");
        

;__ce.end(undefined);
