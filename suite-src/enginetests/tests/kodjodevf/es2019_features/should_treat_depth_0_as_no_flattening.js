/*---
description: js_interpreter es2019_features::should_treat_depth_0_as_no_flattening
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, [2, [3]]];
          const result = arr.flat(0);
          checkEval(JSON.stringify(result), "[1,[2,[3]]]");
        

;__ce.end(undefined);
