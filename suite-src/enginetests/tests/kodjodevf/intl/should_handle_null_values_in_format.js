/*---
description: js_interpreter intl::should_handle_null_values_in_format
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fmt = new Intl.NumberFormat('en-US');
          const result = fmt.format(0);
          checkEval(typeof result === 'string', "true");
        

;__ce.end(undefined);
