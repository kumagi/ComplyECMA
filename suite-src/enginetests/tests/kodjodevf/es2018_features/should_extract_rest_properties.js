/*---
description: js_interpreter es2018_features::should_extract_rest_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2, c: 3 };
          const { a, ...rest } = obj;
          checkEval(rest.b + rest.c, "5");
        

;__ce.end(undefined);
