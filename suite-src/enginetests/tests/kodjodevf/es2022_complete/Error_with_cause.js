/*---
description: js_interpreter es2022_complete::Error_with_cause
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const original = new Error('Original error');
          const wrapped = new Error('Wrapped error', { cause: original });
          checkEval(wrapped.cause.message, "Original error");
        

;__ce.end(undefined);
