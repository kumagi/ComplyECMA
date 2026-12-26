/*---
description: js_interpreter array_includes::should_distinguish_between_null_and_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, null, 3];
          checkEval(arr.includes(undefined), "false");
        

;__ce.end(undefined);
