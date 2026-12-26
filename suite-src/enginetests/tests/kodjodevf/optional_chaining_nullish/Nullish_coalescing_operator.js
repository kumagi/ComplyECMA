/*---
description: js_interpreter optional_chaining_nullish::Nullish_coalescing_operator
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const nullValue = null;
        const undefinedValue = undefined;
        const zeroValue = 0;
        const emptyString = '';
        const result1 = nullValue ?? 'default';
        const result2 = undefinedValue ?? 'default';
        const result3 = zeroValue ?? 'default';
        const result4 = emptyString ?? 'default';
        checkEval([result1, result2, result3, result4], "default,default,0,");
      

;__ce.end(undefined);
