/*---
description: js_interpreter es2019_features::should_flatten_deeply_nested_arrays_with_Infinity
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, [2, [3, [4, [5]]]]];
          const result = arr.flat(Infinity);
          checkEval(JSON.stringify(result), "[1,2,3,4,5]");
        

;__ce.end(undefined);
