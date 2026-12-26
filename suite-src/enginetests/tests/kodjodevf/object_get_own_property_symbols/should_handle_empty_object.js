/*---
description: js_interpreter object_get_own_property_symbols::should_handle_empty_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {};
        checkEval(Object.getOwnPropertySymbols(obj).length, "0");
      

;__ce.end(undefined);
