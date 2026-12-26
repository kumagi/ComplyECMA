/*---
description: js_interpreter object_get_own_property_symbols::should_work_with_well_known_symbols
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {
          [Symbol.iterator]: function() { return { next: () => ({ done: true }) }; },
          [Symbol.toStringTag]: 'CustomObject'
        };
        checkEval(Object.getOwnPropertySymbols(obj).length, "2");
      

;__ce.end(undefined);
