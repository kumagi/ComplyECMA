/*---
description: js_interpreter assignment_operators::array_element_addition_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = [10, 20, 30];
          arr[1] += 5;
          checkEval(arr[1], "25");
        

;__ce.end(undefined);
