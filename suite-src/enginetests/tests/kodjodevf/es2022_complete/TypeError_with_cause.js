/*---
description: js_interpreter es2022_complete::TypeError_with_cause
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const cause = new Error('Cause');
          const err = new TypeError('Type error', { cause: cause });
          checkEval(err.cause.message, "Cause");
        

;__ce.end(undefined);
