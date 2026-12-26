/*---
description: js_interpreter es2019_features::should_flatten_only_one_level_deep
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const result = arr.flatMap(x => [[x * 2]]);
          checkEval(JSON.stringify(result), "[[2],[4],[6]]");
        

;__ce.end(undefined);
