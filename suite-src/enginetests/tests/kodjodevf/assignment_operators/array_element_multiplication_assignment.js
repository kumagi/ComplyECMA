/*---
description: js_interpreter assignment_operators::array_element_multiplication_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = [2, 4, 6];
          arr[0] *= 3;
          checkEval(arr[0], "6");
        

;__ce.end(undefined);
