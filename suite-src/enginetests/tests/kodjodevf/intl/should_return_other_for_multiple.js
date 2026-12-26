/*---
description: js_interpreter intl::should_return_other_for_multiple
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const rules = new Intl.PluralRules('en-US');
          checkEval(rules.select(5), "other");
        

;__ce.end(undefined);
