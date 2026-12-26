/*---
description: js_interpreter numeric_separators::Financial_calculations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const salary = 100_000;
          const bonus = 15_000;
          const taxRate = 0.25;
          const netIncome = (salary + bonus) * (1 - taxRate);
          checkEval(netIncome, "86250");
        

;__ce.end(undefined);
