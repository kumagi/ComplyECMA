/*---
description: js_interpreter generator_yield::should_handle_expressions_after_yield
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* math() {
          const a = yield 5;
          const b = a * 2;
          yield b;
          return b + 1;
        }
        
        const genM1 = math();
        genM1.next().value;
;
        const genM2 = math();
        genM2.next();      
        checkEval(genM2.next(3).value, "6");
      

;__ce.end(undefined);
