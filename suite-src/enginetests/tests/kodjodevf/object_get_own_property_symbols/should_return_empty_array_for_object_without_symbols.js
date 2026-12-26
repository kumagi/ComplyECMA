/*---
description: js_interpreter object_get_own_property_symbols::should_return_empty_array_for_object_without_symbols
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { a: 1, b: 2 };
        checkEval(Object.getOwnPropertySymbols(obj).length, "0");
      

;__ce.end(undefined);
