/*---
description: js_interpreter es2018_check::should_support_overriding_properties_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj1 = {a: 1, b: 2};
          const obj2 = {...obj1, b: 3};
          checkEval(obj2.b, "3");
        

;__ce.end(undefined);
