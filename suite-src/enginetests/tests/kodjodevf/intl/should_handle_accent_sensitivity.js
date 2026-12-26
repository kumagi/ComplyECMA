/*---
description: js_interpreter intl::should_handle_accent_sensitivity
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US', { sensitivity: 'accent' });
          checkEval(collator.compare('e', 'é') !== 0, "true");
        

;__ce.end(undefined);
