/*---
description: js_interpreter es2022_complete::cause_can_be_any_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const err = new Error('Error', { cause: 'string cause' });
          checkEval(err.cause, "string cause");
        

;__ce.end(undefined);
