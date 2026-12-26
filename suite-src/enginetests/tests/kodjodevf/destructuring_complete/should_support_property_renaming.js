/*---
description: js_interpreter destructuring_complete::should_support_property_renaming
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {x: 10, y: 20};
          const {x: a, y: b} = obj;
          checkEval(a + b, "30");
        

;__ce.end(undefined);
