/*---
description: js_interpreter es2020_features::should_convert_BigInt_to_boolean_truthy_falsy
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const zero = 0n;
          const nonZero = 42n;
          const zeroTruthy = !!zero;
          const nonZeroTruthy = !!nonZero;
          checkEval(zeroTruthy + ',' + nonZeroTruthy, "false,true");
        

;__ce.end(undefined);
