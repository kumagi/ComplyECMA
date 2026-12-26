/*---
description: js_interpreter intl::should_handle_PluralRules_with_decimals
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const pr = new Intl.PluralRules('en-US');
          const results = [0.5, 1.0, 1.5, 2.0].map(n => pr.select(n));
          checkEval(results.length === 4, "true");
        

;__ce.end(undefined);
