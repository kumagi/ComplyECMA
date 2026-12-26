/*---
description: js_interpreter logical_assignment::assigns_only_if_left_is_truthy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let a = true;
          let b = false;
          let c = 0;
          let d = 1;
          
          a &&= 'assigned';
          b &&= 'not assigned';
          c &&= 'not assigned';
          d &&= 'assigned';
          
          checkEval([a, b, c, d], "assigned,false,0,assigned");
        

;__ce.end(undefined);
