/*---
description: js_interpreter optional_chaining_nullish::Optional_chaining_delete_short_circuits_on_nullish_base
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const nullObj = null;
        const obj = { nested: { value: 1 } };
        const result1 = delete nullObj?.nested.value;
        const result2 = delete nullObj?.nested['value'];
        const result3 = delete obj?.nested.value;
        checkEval([result1, result2, result3, JSON.stringify(obj)], "true,true,true,{\"nested\":{}}");
      

;__ce.end(undefined);
