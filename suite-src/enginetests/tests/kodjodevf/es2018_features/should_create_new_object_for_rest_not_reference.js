/*---
description: js_interpreter es2018_features::should_create_new_object_for_rest_not_reference
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2 };
          const { a, ...rest } = obj;
          rest.b = 99;
          checkEval(obj.b, "2");
        

;__ce.end(undefined);
