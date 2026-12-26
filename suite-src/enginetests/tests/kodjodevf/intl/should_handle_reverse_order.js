/*---
description: js_interpreter intl::should_handle_reverse_order
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US');
          const arr = ['c', 'a', 'b'];
          arr.sort((a, b) => -collator.compare(a, b));
          checkEval(arr.join(','), "c,b,a");
        

;__ce.end(undefined);
