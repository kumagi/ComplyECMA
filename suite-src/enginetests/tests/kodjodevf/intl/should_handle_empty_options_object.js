/*---
description: js_interpreter intl::should_handle_empty_options_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fmt = new Intl.NumberFormat('en-US', {});
          checkEval(typeof fmt.format(1234) === 'string', "true");
        

;__ce.end(undefined);
