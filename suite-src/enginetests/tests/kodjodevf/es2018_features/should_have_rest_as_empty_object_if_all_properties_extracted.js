/*---
description: js_interpreter es2018_features::should_have_rest_as_empty_object_if_all_properties_extracted
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2 };
          const { a, b, ...rest } = obj;
          checkEval(Object.keys(rest).length, "0");
        

;__ce.end(undefined);
