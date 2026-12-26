/*---
description: js_interpreter intl::getCanonicalLocales_should_handle_multiple_locales
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const locales = Intl.getCanonicalLocales(['en-US', 'fr-FR', 'de-DE']);
          checkEval(locales.length, "3");
        

;__ce.end(undefined);
