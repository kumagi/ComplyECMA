/*---
description: js_interpreter intl::should_handle_numeric_sorting
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const collator = new Intl.Collator('en-US', { numeric: true });
          const arr = ['2', '10', '1'];
          arr.sort((a, b) => collator.compare(a, b));
          checkEval(arr.join(','), "1,2,10");
        

;__ce.end(undefined);
