/*---
description: js_interpreter array_includes::should_find_object_by_reference
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {a: 1};
          const arr = [obj, {b: 2}];
          checkEval(arr.includes(obj), "true");
        

;__ce.end(undefined);
