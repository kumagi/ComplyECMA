/*---
description: js_interpreter exponentiation_operator::exponential_growth_simulation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function exponentialGrowth(initial, rate, time) {
          return initial * (2 ** (rate * time));
        }
        checkEval(exponentialGrowth(100, 0.5, 4), "400");
      

;__ce.end(undefined);
