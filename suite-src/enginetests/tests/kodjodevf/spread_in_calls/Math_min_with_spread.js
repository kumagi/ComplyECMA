/*---
description: js_interpreter spread_in_calls::Math_min_with_spread
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const numbers = [5, 2, 8, 1, 9, 3];
        checkEval(Math.min(...numbers), "1");
      

;__ce.end(undefined);
