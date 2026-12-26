/*---
description: js_interpreter spread_operator::Spread_with_function_expression
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var createArray = function() { return [1, 2, 3]; };
          var result = [0, ...createArray(), 4];
          checkEval(result, "0,1,2,3,4");
        

;__ce.end(undefined);
