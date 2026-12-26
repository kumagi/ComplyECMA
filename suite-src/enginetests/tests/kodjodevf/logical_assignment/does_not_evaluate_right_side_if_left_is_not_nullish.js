/*---
description: js_interpreter logical_assignment::does_not_evaluate_right_side_if_left_is_not_nullish
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let called = false;
          let x = 0;
          
          x ??= (called = true, 'value');
          
          checkEval([x, called], "0,false");
        

;__ce.end(undefined);
