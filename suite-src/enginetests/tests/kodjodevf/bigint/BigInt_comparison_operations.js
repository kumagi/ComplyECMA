/*---
description: js_interpreter bigint::BigInt_comparison_operations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const a = BigInt(100);
        const b = BigInt(200);
        checkEval([a < b, a > b, a === BigInt(100), a !== b], "true,false,true,true");
      

;__ce.end(undefined);
