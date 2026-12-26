/*---
description: js_interpreter array_includes::should_search_from_negative_index_from_end
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          checkEval(arr.includes(3, -3), "true");
        

;__ce.end(undefined);
