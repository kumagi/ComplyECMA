/*---
description: js_interpreter es2021_features::AND_assignment_assigns_if_left_is_truthy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 1;
        x &&= 2;
        checkEval(x, "2");
      

;__ce.end(undefined);
