/*---
description: js_interpreter destructuring_complete::should_work_with_let
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = {x: 10, y: 20};
          let {x, y} = obj;
          x = x + 5;
          y = y + 10;
          checkEval(x + y, "45");
        

;__ce.end(undefined);
