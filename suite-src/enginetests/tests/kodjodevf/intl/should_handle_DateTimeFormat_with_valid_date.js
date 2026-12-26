/*---
description: js_interpreter intl::should_handle_DateTimeFormat_with_valid_date
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fmt = new Intl.DateTimeFormat('en-US');
          const result = fmt.format(new Date(2024, 0, 15));
          checkEval(result.length > 0, "true");
        

;__ce.end(undefined);
