/*---
description: js_interpreter array_includes::should_be_usable_in_ternary_operator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const message = arr.includes(2) ? "found" : "not found";
          checkEval(message, "found");
        

;__ce.end(undefined);
