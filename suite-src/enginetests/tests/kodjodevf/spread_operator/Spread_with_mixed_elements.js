/*---
description: js_interpreter spread_operator::Spread_with_mixed_elements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = [2, 3];
          var result = [1, ...arr, 4, 5];
          checkEval(result, "1,2,3,4,5");
        

;__ce.end(undefined);
