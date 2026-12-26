/*---
description: js_interpreter es2020_features::should_short_circuit_evaluation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let called = false;
          function sideEffect() {
            called = true;
            return 'side';
          }
          const result = 'value' ?? sideEffect();
          checkEval(called, "false");
        

;__ce.end(undefined);
