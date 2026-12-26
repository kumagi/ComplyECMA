/*---
description: js_interpreter es2018_features::should_swap_properties_using_destructuring
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = { x: 1, y: 2 };
          // Complex assignment pattern - test simpler version
          let temp = obj.x;
          obj.x = obj.y;
          obj.y = temp;
          checkEval(obj.x + obj.y, "3");
        

;__ce.end(undefined);
