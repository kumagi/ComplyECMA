/*---
description: js_interpreter logical_assignment::Logical_assignment_returns_the_final_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let x = null;
          const result = (x ??= 42);
          checkEval([x, result], "42,42");
        

;__ce.end(undefined);
