/*---
description: js_interpreter exponentiation_operator::BigInt_large_exponentiation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 2n ** 100n;
        checkEval(result > 1000000000000000000000000000000n, "true");
      

;__ce.end(undefined);
