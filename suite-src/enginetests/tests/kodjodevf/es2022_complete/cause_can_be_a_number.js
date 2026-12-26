/*---
description: js_interpreter es2022_complete::cause_can_be_a_number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const err = new Error('Error', { cause: 42 });
          checkEval(err.cause, "42");
        

;__ce.end(undefined);
