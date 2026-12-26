/*---
description: js_interpreter spread_in_calls::Math_max_with_spread_and_additional_args
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const numbers = [5, 2, 8];
        checkEval(Math.max(...numbers, 10, 1), "10");
      

;__ce.end(undefined);
