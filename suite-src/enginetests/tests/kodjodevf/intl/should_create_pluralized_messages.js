/*---
description: js_interpreter intl::should_create_pluralized_messages
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function formatItems(count, locale) {
            const pr = new Intl.PluralRules(locale);
            const category = pr.select(count);
            
            const messages = {
              one: count + ' item',
              other: count + ' items'
            };
            
            return messages[category] || messages.other;
          }
          
          const results = [
            formatItems(0, 'en-US'),
            formatItems(1, 'en-US'),
            formatItems(5, 'en-US')
          ];
          
          checkEval(results[1] === '1 item' && results[2] === '5 items', "true");
        

;__ce.end(undefined);
