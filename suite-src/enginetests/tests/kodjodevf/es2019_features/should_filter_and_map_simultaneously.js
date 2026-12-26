/*---
description: js_interpreter es2019_features::should_filter_and_map_simultaneously
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          const result = arr.flatMap(x => x % 2 === 0 ? [x] : []);
          checkEval(JSON.stringify(result), "[2,4]");
        

;__ce.end(undefined);
