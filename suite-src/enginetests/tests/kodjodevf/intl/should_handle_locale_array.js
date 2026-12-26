/*---
description: js_interpreter intl::should_handle_locale_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const fmt = new Intl.NumberFormat(['fr-FR', 'en-US']);
          checkEval(typeof fmt.format(1234.56) === 'string', "true");
        

;__ce.end(undefined);
