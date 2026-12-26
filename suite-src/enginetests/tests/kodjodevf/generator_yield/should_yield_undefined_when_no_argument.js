/*---
description: js_interpreter generator_yield::should_yield_undefined_when_no_argument
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* genUndef() {
          yield;
          yield undefined;
        }
        
        const gU = genUndef();
        const a = gU.next();
        checkEval(a.value === undefined, "true");
      

;__ce.end(undefined);
