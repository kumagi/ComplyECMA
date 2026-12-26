/*---
description: js_interpreter generator_basic::Generator_has_next_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* gen() {
          return 42;
        }
        
        var g = gen();
        checkEval(typeof g.next, "function");
      

;__ce.end(undefined);
