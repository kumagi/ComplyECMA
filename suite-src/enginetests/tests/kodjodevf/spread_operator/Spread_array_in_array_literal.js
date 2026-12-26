/*---
description: js_interpreter spread_operator::Spread_array_in_array_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr1 = [1, 2, 3];
          var arr2 = [4, 5, 6];
          var combined = [...arr1, ...arr2];
          checkEval(combined, "1,2,3,4,5,6");
        

;__ce.end(undefined);
