/*---
description: js_interpreter array_includes::should_stop_searching_when_found
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3, 4, 5];
          const result = arr.includes(2);
          checkEval(result, "true");
        

;__ce.end(undefined);
