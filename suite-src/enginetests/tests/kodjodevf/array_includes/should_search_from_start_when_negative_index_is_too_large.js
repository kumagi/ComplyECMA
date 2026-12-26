/*---
description: js_interpreter array_includes::should_search_from_start_when_negative_index_is_too_large
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          checkEval(arr.includes(1, -10), "true");
        

;__ce.end(undefined);
