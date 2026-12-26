/*---
description: js_interpreter optional_chaining_nullish::Optional_chaining_with_property_access
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { prop: 'value' };
        const nullObj = null;
        const result1 = obj?.prop;
        const result2 = nullObj?.prop;
        checkEval([result1, result2], "value,");
      

;__ce.end(undefined);
