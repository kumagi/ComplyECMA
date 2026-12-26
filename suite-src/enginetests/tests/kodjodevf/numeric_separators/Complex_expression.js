/*---
description: js_interpreter numeric_separators::Complex_expression
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const price = 1_000_000;
          const tax = 0.15;
          const total = price * (1 + tax);
          checkEval(total, "1150000");
        

;__ce.end(undefined);
