/*---
description: js_interpreter es2018_features::should_extract_prices_without_currency_symbol
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

          const text = 'Items cost $50, €60, and £70';
          const regex = /(?<=\$)\d+/;
          const match = text.match(regex);
          checkEval(match ? match[0] : null, "50");
        

;__ce.end(undefined);
