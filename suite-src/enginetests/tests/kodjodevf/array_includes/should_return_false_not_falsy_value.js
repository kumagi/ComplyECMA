/*---
description: js_interpreter array_includes::should_return_false_not_falsy_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const result = arr.includes(9);
          checkEval(result === false, "true");
        

;__ce.end(undefined);
