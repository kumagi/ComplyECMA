/*---
description: js_interpreter assignment_operators::dynamic_array_index_assignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = [1, 2, 3, 4, 5];
          var index = 2;
          arr[index] += 7;
          checkEval(arr[2], "10");
        

;__ce.end(undefined);
