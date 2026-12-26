/*---
description: js_interpreter generator_yield::should_preserve_state_between_yields
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* counter() {
          let count = 0;
          yield count++;
          yield count++;
          yield count++;
        }
        
        const genA = counter();
        const a1 = genA.next();
        const a2 = genA.next();
        const a3 = genA.next();
        
        checkEval([a1.value, a2.value, a3.value], "0,1,2");
      

;__ce.end(undefined);
