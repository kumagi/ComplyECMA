/*---
description: js_interpreter es2020_features::should_compare_BigInt_with_Number_using
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const big = 10n;
          const num = 10;
          const eq = big == num;
          checkEval(eq, "true");
        

;__ce.end(undefined);
