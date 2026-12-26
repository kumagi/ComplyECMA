/*---
description: js_interpreter intl::should_handle_Collator_with_empty_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US');
          checkEval(collator.compare('', '') === 0, "true");
        

;__ce.end(undefined);
