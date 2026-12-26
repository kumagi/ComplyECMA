/*---
description: js_interpreter optional_chaining_nullish::Optional_chaining_with_method_call
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { method: function() { return 'called'; } };
        const nullObj = null;
        const result1 = obj?.method();
        const result2 = nullObj?.method();
        checkEval([result1, result2], "called,");
      

;__ce.end(undefined);
