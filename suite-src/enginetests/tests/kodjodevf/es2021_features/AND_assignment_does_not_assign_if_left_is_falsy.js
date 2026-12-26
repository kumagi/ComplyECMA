/*---
description: js_interpreter es2021_features::AND_assignment_does_not_assign_if_left_is_falsy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 0;
        x &&= 2;
        checkEval(x, "0");
      

;__ce.end(undefined);
