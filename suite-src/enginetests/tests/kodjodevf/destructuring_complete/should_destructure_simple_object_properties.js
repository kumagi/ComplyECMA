/*---
description: js_interpreter destructuring_complete::should_destructure_simple_object_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {x: 10, y: 20};
          const {x, y} = obj;
          checkEval(x + y, "30");
        

;__ce.end(undefined);
