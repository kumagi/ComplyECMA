/*---
description: js_interpreter generator_basic::Calling_generator_function_returns_a_generator_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* gen() {
          return 42;
        }
        
        var g = gen();
        checkEval(typeof g, "object");
      

;__ce.end(undefined);
