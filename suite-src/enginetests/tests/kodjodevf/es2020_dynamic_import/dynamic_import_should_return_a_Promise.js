/*---
description: js_interpreter es2020_dynamic_import::dynamic_import_should_return_a_Promise
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const modulePromise = import("./test.js");
        checkEval(typeof modulePromise, "object");
      

;__ce.end(undefined);
