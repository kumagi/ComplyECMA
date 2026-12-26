/*---
description: js_interpreter es2018_features::should_spread_simple_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = { a: 1, b: 2 };
          const obj2 = { ...obj1 };
          checkEval(obj2.a, "1");
        

;__ce.end(undefined);
