/*---
description: js_interpreter es2018_features::should_work_with_default_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: 2 };
          const { a = 10, c = 99, ...rest } = obj;
          checkEval(c + rest.b, "101");
        

;__ce.end(undefined);
