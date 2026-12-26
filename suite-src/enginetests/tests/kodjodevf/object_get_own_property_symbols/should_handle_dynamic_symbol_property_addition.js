/*---
description: js_interpreter object_get_own_property_symbols::should_handle_dynamic_symbol_property_addition
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s1 = Symbol('first');
        const s2 = Symbol('second');
        
        const obj = { [s1]: 1 };
        let count1 = Object.getOwnPropertySymbols(obj).length;
        
        obj[s2] = 2;
        let count2 = Object.getOwnPropertySymbols(obj).length;
        
        checkEval(count1 === 1 && count2 === 2, "true");
      

;__ce.end(undefined);
