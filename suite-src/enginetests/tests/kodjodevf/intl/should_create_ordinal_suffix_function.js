/*---
description: js_interpreter intl::should_create_ordinal_suffix_function
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function getOrdinal(n, locale) {
            const pr = new Intl.PluralRules(locale, { type: 'ordinal' });
            const suffixes = {
              one: 'st',
              two: 'nd',
              few: 'rd',
              other: 'th'
            };
            
            const category = pr.select(n);
            return n + (suffixes[category] || suffixes.other);
          }
          
          const results = [
            getOrdinal(1, 'en-US'),
            getOrdinal(2, 'en-US'),
            getOrdinal(3, 'en-US'),
            getOrdinal(4, 'en-US'),
            getOrdinal(11, 'en-US'),
            getOrdinal(21, 'en-US')
          ];
          
          checkEval(results[0] === '1st' && results[3] === '4th', "true");
        

;__ce.end(undefined);
