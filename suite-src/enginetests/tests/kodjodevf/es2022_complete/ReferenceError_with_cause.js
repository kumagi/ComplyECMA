/*---
description: js_interpreter es2022_complete::ReferenceError_with_cause
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const cause = new Error('Not found');
          const err = new ReferenceError('Reference error', { cause: cause });
          checkEval(err.cause.message, "Not found");
        

;__ce.end(undefined);
