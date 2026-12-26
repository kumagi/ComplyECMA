/*---
description: js_interpreter object_get_own_property_symbols::should_work_with_Symbol_for_global_symbols
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s1 = Symbol.for('global1');
        const s2 = Symbol.for('global2');
        
        const obj = {
          [s1]: 'first',
          [s2]: 'second'
        };
        
        const symbols = Object.getOwnPropertySymbols(obj);
        checkEval(symbols.length === 2 && symbols[0] === s1 && symbols[1] === s2, "true");
      

;__ce.end(undefined);
