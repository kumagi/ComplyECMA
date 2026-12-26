/*---
description: js_interpreter intl::getCanonicalLocales_should_handle_single_locale
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const locales = Intl.getCanonicalLocales('en-US');
          checkEval(Array.isArray(locales) && locales.length === 1, "true");
        

;__ce.end(undefined);
