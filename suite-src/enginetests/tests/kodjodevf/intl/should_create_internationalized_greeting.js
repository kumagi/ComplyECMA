/*---
description: js_interpreter intl::should_create_internationalized_greeting
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function greet(name, items, locale) {
            const listFmt = new Intl.ListFormat(locale, { 
              type: 'conjunction',
              style: 'long' 
            });
            
            const pr = new Intl.PluralRules(locale);
            const count = items.length;
            const category = pr.select(count);
            
            const itemText = category === 'one' ? 'item' : 'items';
            const itemList = count > 0 ? listFmt.format(items) : 'nothing';
            
            return 'Hello ' + name + '! You have ' + count + ' ' + itemText + ': ' + itemList + '.';
          }
          
          const greeting = greet('John', ['apple', 'banana', 'cherry'], 'en-US');
          checkEval(greeting.includes('John') && greeting.includes('3 items') && greeting.includes('and'), "true");
        

;__ce.end(undefined);
