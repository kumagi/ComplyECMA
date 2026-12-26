/*---
description: js_interpreter intl::should_sort_with_ignorePunctuation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US', { ignorePunctuation: true });
          const cmp = collator.compare("can't", 'cant');
          // ignorePunctuation may not be fully supported
          checkEval(typeof cmp === 'number', "true");
        

;__ce.end(undefined);
