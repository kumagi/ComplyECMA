/*---
description: js_interpreter intl::should_handle_decimal_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const rules = new Intl.PluralRules('en-US');
          checkEval(rules.select(1.5), "other");
        

;__ce.end(undefined);
