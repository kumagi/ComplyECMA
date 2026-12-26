/*---
description: js_interpreter es2021_features::OR_assignment_does_not_assign_if_left_is_truthy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 1;
        x ||= 42;
        checkEval(x, "1");
      

;__ce.end(undefined);
