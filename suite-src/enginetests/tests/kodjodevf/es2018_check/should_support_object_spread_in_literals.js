/*---
description: js_interpreter es2018_check::should_support_object_spread_in_literals
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = {a: 1, b: 2};
          const obj2 = {c: 3, d: 4};
          const merged = {...obj1, ...obj2};
          checkEval(merged.a + merged.c, "4");
        

;__ce.end(undefined);
