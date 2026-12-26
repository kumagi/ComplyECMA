/*---
description: js_interpreter symbol::globalThis_provides_access_to_global_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        globalThis.testVar = 'hello';
        const result = globalThis.testVar;
        checkEval(result, "hello");
      

;__ce.end(undefined);
