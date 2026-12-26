/*---
description: js_interpreter promise::Promise_finally_method_exists
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var promise = Promise.resolve(42);
        checkEval(typeof promise["finally"], "function");
      

;__ce.end(undefined);
