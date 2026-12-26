/*---
description: js_interpreter optional_chaining_nullish::Combined_optional_chaining_and_nullish_coalescing
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { nested: { value: 'test' } };
        const nullObj = null;
        const result1 = obj?.nested?.value ?? 'default';
        const result2 = nullObj?.nested?.value ?? 'default';
        checkEval([result1, result2], "test,default");
      

;__ce.end(undefined);
