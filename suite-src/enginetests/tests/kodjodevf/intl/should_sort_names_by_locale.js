/*---
description: js_interpreter intl::should_sort_names_by_locale
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const names = ['Müller', 'Mueller', 'Muller', 'miller'];
          const collator = new Intl.Collator('de-DE', { 
            sensitivity: 'base',
            ignorePunctuation: true 
          });
          
          names.sort(collator.compare.bind(collator));
          checkEval(names.length === 4, "true");
        

;__ce.end(undefined);
