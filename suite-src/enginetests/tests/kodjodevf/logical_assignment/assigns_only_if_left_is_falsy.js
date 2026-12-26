/*---
description: js_interpreter logical_assignment::assigns_only_if_left_is_falsy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let a = false;
          let b = true;
          let c = 0;
          let d = '';
          let e = 'hello';
          
          a ||= 'assigned';
          b ||= 'not assigned';
          c ||= 'assigned';
          d ||= 'assigned';
          e ||= 'not assigned';
          
          checkEval([a, b, c, d, e], "assigned,true,assigned,assigned,hello");
        

;__ce.end(undefined);
