/*---
description: js_interpreter bigint::BigInt_prototype_methods_on_constructor_instances
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const big = BigInt("123");
        checkEval([big.toString(), big.toString(16)], "123,7b");
      

;__ce.end(undefined);
