/*---
description: js_interpreter generator_yield::should_support_generator_return_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* genRet() {
          yield 1;
          yield 2;
          yield 3;
        }
        
        const gR1 = genRet();
        gR1.next();
        const b = gR1['return'](99);
        b.value;
;
        const gR2 = genRet();
        gR2.next();
        gR2['return'](99);
        const c = gR2.next();
        checkEval(c.done, "true");
      

;__ce.end(undefined);
