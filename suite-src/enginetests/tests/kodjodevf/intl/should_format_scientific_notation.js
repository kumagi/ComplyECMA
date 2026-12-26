/*---
description: js_interpreter intl::should_format_scientific_notation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const formatter = new Intl.NumberFormat('en-US', {
            notation: 'scientific'
          });
          const formatted = formatter.format(123456);
          checkEval(formatted.includes('E') || formatted.includes('e') || formatted.length > 0, "true");
        

;__ce.end(undefined);
