/*---
description: js_interpreter array_includes::should_return_true_not_truthy_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const result = arr.includes(2);
          checkEval(result === true, "true");
        

;__ce.end(undefined);
