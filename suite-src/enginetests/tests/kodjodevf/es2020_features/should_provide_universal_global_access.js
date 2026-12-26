/*---
description: js_interpreter es2020_features::should_provide_universal_global_access
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          // Simulate checking in different contexts
          const g1 = globalThis;
          checkEval((function() {
            const g2 = globalThis;
            return g1 === g2;
          })(), "true");
        

;__ce.end(undefined);
