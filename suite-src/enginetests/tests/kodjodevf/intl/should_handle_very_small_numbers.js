/*---
description: js_interpreter intl::should_handle_very_small_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fmt = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 10
          });
          const result = fmt.format(0.0000000001);
          checkEval(result.length > 0, "true");
        

;__ce.end(undefined);
