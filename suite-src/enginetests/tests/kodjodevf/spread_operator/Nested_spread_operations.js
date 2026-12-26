/*---
description: js_interpreter spread_operator::Nested_spread_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr1 = [1, 2];
          var arr2 = [3, 4];
          var arr3 = [...arr1, ...arr2];
          var arr4 = [0, ...arr3, 5];
          checkEval(arr4, "0,1,2,3,4,5");
        

;__ce.end(undefined);
