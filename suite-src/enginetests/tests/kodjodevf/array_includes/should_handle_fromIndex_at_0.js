/*---
description: js_interpreter array_includes::should_handle_fromIndex_at_0
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          checkEval(arr.includes(1, 0), "true");
        

;__ce.end(undefined);
