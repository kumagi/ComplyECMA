/*---
description: js_interpreter object_get_own_property_symbols::should_return_symbols_in_insertion_order
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s1 = Symbol('first');
        const s2 = Symbol('second');
        const s3 = Symbol('third');
        
        const obj = {
          [s1]: 1,
          [s2]: 2,
          [s3]: 3
        };
        
        const symbols = Object.getOwnPropertySymbols(obj);
        checkEval(symbols[0] === s1 && symbols[1] === s2 && symbols[2] === s3, "true");
      

;__ce.end(undefined);
