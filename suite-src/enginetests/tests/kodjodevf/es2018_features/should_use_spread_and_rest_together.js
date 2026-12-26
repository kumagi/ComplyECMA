/*---
description: js_interpreter es2018_features::should_use_spread_and_rest_together
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = { a: 1, b: 2, c: 3 };
          const { a, ...rest } = obj1;
          const obj2 = { ...rest, d: 4 };
          checkEval(obj2.b + obj2.c + obj2.d, "9");
        

;__ce.end(undefined);
