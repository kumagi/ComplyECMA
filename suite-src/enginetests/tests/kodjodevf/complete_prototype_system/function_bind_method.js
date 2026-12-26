/*---
description: js_interpreter complete_prototype_system::function_bind_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function multiply(a, b) {
            return a * b;
          }
          var double = multiply.bind(null, 2);
          checkEval(double(5), "10");
        

;__ce.end(undefined);
