/*---
description: js_interpreter intl::should_handle_undefined_locale_gracefully
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fmt = new Intl.NumberFormat(undefined);
          checkEval(typeof fmt.format(1234) === 'string', "true");
        

;__ce.end(undefined);
