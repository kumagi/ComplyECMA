/*---
description: js_interpreter es2018_features::should_work_with_nested_destructuring
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1, b: { c: 2, d: 3 }, e: 4 };
          const { a, b: { c }, ...rest } = obj;
          checkEval(rest.e, "4");
        

;__ce.end(undefined);
