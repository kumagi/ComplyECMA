/*---
description: js_interpreter es2020_features::should_not_strictly_equal_BigInt_and_Number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const big = 10n;
          const num = 10;
          const strictEq = big === num;
          checkEval(strictEq, "false");
        

;__ce.end(undefined);
