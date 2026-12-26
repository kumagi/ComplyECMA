/*---
description: js_interpreter es2018_features::should_override_properties_with_later_spreads
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = { a: 1, b: 2 };
          const obj2 = { b: 3, c: 4 };
          const merged = { ...obj1, ...obj2 };
          checkEval(merged.b, "3");
        

;__ce.end(undefined);
