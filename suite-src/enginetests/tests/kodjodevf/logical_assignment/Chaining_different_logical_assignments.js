/*---
description: js_interpreter logical_assignment::Chaining_different_logical_assignments
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let a = null;
          let b = 0;
          let c = false;
          
          a ??= 10;  // null -> 10
          b ||= 20;  // 0 (falsy) -> 20
          c &&= 30;  // false (falsy) -> stays false
          
          checkEval([a, b, c], "10,20,false");
        

;__ce.end(undefined);
