/*---
description: js_interpreter spread_operator::Spread_object_in_object_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var obj1 = {a: 1, b: 2};
          var obj2 = {c: 3, d: 4};
          var combined = {...obj1, ...obj2};
          checkEval(combined.a + combined.b + combined.c + combined.d, "10");
        

;__ce.end(undefined);
