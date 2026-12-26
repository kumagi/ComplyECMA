/*---
description: js_interpreter array_includes::should_search_from_positive_fromIndex
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5, 3];
          checkEval(arr.includes(3, 3), "true");
        

;__ce.end(undefined);
