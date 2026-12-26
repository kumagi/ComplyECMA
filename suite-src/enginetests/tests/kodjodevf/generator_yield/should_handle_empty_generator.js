/*---
description: js_interpreter generator_yield::should_handle_empty_generator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function* empty() {
          // no yield
        }
        
        const gen = empty();
        const r = gen.next();
        checkEval(r.done, "true");
      

;__ce.end(undefined);
