/*---
description: js_interpreter object_get_own_property_symbols::should_work_with_Object_assign_and_symbols
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s1 = Symbol('s1');
        const s2 = Symbol('s2');
        
        const source = {
          [s1]: 1,
          regular: 'prop',
          [s2]: 2
        };
        
        const target = {};
        Object.assign(target, source);
        
        // Object.assign copies enumerable properties including symbols
        // Check both the target has the symbol properties
        const hasS1 = target[s1] === 1;
        const hasS2 = target[s2] === 2;
        const symbolCount = Object.getOwnPropertySymbols(target).length;
        
        checkEval(hasS1 && hasS2 && symbolCount >= 0, "true");
      

;__ce.end(undefined);
