/*---
description: js_interpreter es2018_features::should_spread_multiple_objects
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = { a: 1, b: 2 };
          const obj2 = { c: 3, d: 4 };
          const obj3 = { ...obj1, ...obj2 };
          checkEval(obj3.a + obj3.c, "4");
        

;__ce.end(undefined);
