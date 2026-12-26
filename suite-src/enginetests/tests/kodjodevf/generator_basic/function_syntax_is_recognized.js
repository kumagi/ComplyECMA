/*---
description: js_interpreter generator_basic::function_syntax_is_recognized
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* gen() {
          return 42;
        }
        
        checkEval(typeof gen, "function");
      

;__ce.end(undefined);
