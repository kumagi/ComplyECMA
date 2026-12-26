/*---
description: js_interpreter es2021_features::OR_assignment_assigns_if_left_is_falsy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let x = 0;
        x ||= 42;
        checkEval(x, "42");
      

;__ce.end(undefined);
