/*---
description: js_interpreter spread_operator::Spread_with_override
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj1 = {a: 1, b: 2};
          var obj2 = {b: 3, c: 4};
          var combined = {...obj1, ...obj2};
          checkEval(combined.b, "3"); // obj2.b should override obj1.b
        

;__ce.end(undefined);
