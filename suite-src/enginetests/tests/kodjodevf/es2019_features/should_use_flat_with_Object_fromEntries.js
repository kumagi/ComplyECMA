/*---
description: js_interpreter es2019_features::should_use_flat_with_Object_fromEntries
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const nested = [[['a', 1]], [['b', 2]]];
        const flattened = nested.flat(1);
        const obj = Object.fromEntries(flattened);
        checkEval(JSON.stringify(obj), "{\"a\":1,\"b\":2}");
      

;__ce.end(undefined);
