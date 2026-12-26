/*---
description: js_interpreter es2020_features::should_chain_multiple_coalescing_operators
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const a = null;
          const b = undefined;
          const c = 'value';
          const result = a ?? b ?? c ?? 'default';
          checkEval(result, "value");
        

;__ce.end(undefined);
