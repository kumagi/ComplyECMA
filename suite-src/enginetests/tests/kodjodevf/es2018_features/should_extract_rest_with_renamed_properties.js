/*---
description: js_interpreter es2018_features::should_extract_rest_with_renamed_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2, c: 3 };
          const { a: first, ...rest } = obj;
          checkEval(first + rest.b, "3");
        

;__ce.end(undefined);
