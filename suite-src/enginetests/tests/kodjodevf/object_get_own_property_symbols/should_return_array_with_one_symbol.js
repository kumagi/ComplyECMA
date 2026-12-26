/*---
description: js_interpreter object_get_own_property_symbols::should_return_array_with_one_symbol
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const s = Symbol('test');
        const obj = { [s]: 42 };
        checkEval(Object.getOwnPropertySymbols(obj).length, "1");
      

;__ce.end(undefined);
