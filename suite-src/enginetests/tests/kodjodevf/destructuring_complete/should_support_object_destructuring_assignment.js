/*---
description: js_interpreter destructuring_complete::should_support_object_destructuring_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x, y;
        ({x, y} = {x: 10, y: 20});
        checkEval(x + y, "30");
      

;__ce.end(undefined);
