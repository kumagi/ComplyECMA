/*---
description: js_interpreter complete_prototype_system::function_apply_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function sum(a, b, c) {
            return a + b + c;
          }
          checkEval(sum.apply(null, [1, 2, 3]), "6");
        

;__ce.end(undefined);
