/*---
description: js_interpreter array_includes::should_treat_0_and_0_as_equal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, +0, 3];
          checkEval(arr.includes(-0), "true");
        

;__ce.end(undefined);
