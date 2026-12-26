/*---
description: js_interpreter es2020_features::should_support_comparison_operators
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const a = 10n;
          const b = 20n;
          const lt = a < b;
          const gt = a > b;
          const eq = a === a;
          const ne = a !== b;
          checkEval(lt + ',' + gt + ',' + eq + ',' + ne, "true,false,true,true");
        

;__ce.end(undefined);
