/*---
description: js_interpreter array_includes::should_return_false_when_searching_in_empty_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [];
          checkEval(arr.includes(undefined), "false");
        

;__ce.end(undefined);
