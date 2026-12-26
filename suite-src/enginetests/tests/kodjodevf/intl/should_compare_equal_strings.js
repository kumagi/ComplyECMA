/*---
description: js_interpreter intl::should_compare_equal_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US');
          checkEval(collator.compare('hello', 'hello'), "0");
        

;__ce.end(undefined);
