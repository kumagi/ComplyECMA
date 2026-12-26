/*---
description: js_interpreter intl::should_compare_with_case_sensitivity
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US', { sensitivity: 'case' });
          checkEval(collator.compare('A', 'a') !== 0, "true");
        

;__ce.end(undefined);
