/*---
description: js_interpreter array_includes::should_search_until_end_if_not_found
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          const result = arr.includes(9);
          checkEval(result, "false");
        

;__ce.end(undefined);
