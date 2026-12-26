/*---
description: js_interpreter object_get_own_property_symbols::should_return_array_with_multiple_symbols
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
          regularProp: 'not a symbol',
          [s3]: 3
        };
        checkEval(Object.getOwnPropertySymbols(obj).length, "3");
      

;__ce.end(undefined);
