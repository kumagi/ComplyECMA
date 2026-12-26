/*---
description: js_interpreter es2022_complete::cause_can_be_an_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const cause = { code: 404, message: 'Not found' };
          const err = new Error('Error', { cause: cause });
          checkEval(err.cause.code, "404");
        

;__ce.end(undefined);
