/*---
description: js_interpreter spread_operator::Empty_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var empty = [];
          var result = [1, ...empty, 2];
          checkEval(result, "1,2");
        

;__ce.end(undefined);
