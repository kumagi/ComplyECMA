/*---
description: js_interpreter array_includes::should_handle_array_with_mixed_types
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, "2", true, null, undefined, {a: 1}];
          checkEval(arr.includes(true), "true");
        

;__ce.end(undefined);
