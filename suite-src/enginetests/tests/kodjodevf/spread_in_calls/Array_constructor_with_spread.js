/*---
description: js_interpreter spread_in_calls::Array_constructor_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const sizes = [5];
        const arr = new Array(...sizes);
        checkEval(arr.length, "5");
      

;__ce.end(undefined);
