/*---
description: js_interpreter es2019_features::should_not_modify_original_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, [2, 3]];
          const result = arr.flat();
          const unchanged = JSON.stringify(arr);
          const flattened = JSON.stringify(result);
          checkEval(unchanged + '|' + flattened, "[1,[2,3]]|[1,2,3]");
        

;__ce.end(undefined);
