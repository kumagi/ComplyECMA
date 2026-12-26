/*---
description: js_interpreter intl::should_compare_case_insensitively_with_base_sensitivity
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US', { sensitivity: 'base' });
          checkEval(collator.compare('A', 'a'), "0");
        

;__ce.end(undefined);
