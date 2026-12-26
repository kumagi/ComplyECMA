/*---
description: js_interpreter intl::should_format_single_item
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const lf = new Intl.ListFormat('en-US');
          checkEval(lf.format(['apple']), "apple");
        

;__ce.end(undefined);
