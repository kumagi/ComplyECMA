/*---
description: js_interpreter array_includes::should_find_boolean_in_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [true, false, true];
          checkEval(arr.includes(false), "true");
        

;__ce.end(undefined);
