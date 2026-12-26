/*---
description: js_interpreter es2018_features::should_work_with_array_destructuring_and_object_rest
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const data = [{ a: 1, b: 2, c: 3 }, { x: 10 }];
          const [{ a, ...rest }] = data;
          checkEval(rest.b + rest.c, "5");
        

;__ce.end(undefined);
