/*---
description: js_interpreter generator_yield::should_yield_multiple_values_in_sequence
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* numbers() {
          yield 1;
          yield 2;
          yield 3;
        }
        
        const gen1 = numbers();
        const a = gen1.next();
        const b = gen1.next();
        const c = gen1.next();
        const d = gen1.next();
        
        checkEval([a.value, b.value, c.value, d.done], "1,2,3,true");
      

;__ce.end(undefined);
