/*---
description: js_interpreter logical_assignment::assigns_only_if_left_is_null_or_undefined
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let a = null;
          let b = undefined;
          let c = 0;
          let d = false;
          let e = '';
          let f = 'hello';
          
          a ??= 'assigned';
          b ??= 'assigned';
          c ??= 'not assigned';
          d ??= 'not assigned';
          e ??= 'not assigned';
          f ??= 'not assigned';
          
          checkEval([a, b, c, d, e, f], "assigned,assigned,0,false,,hello");
        

;__ce.end(undefined);
