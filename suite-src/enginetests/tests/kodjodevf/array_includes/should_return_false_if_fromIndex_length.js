/*---
description: js_interpreter array_includes::should_return_false_if_fromIndex_length
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          checkEval(arr.includes(1, 10), "false");
        

;__ce.end(undefined);
