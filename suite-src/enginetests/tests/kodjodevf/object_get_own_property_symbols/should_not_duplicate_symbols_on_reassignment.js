/*---
description: js_interpreter object_get_own_property_symbols::should_not_duplicate_symbols_on_reassignment
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s = Symbol('test');
        const obj = { [s]: 1 };
        
        // Reassign the same symbol property
        obj[s] = 2;
        obj[s] = 3;
        
        checkEval(Object.getOwnPropertySymbols(obj).length, "1");
      

;__ce.end(undefined);
