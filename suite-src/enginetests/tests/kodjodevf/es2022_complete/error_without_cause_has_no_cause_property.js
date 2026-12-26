/*---
description: js_interpreter es2022_complete::error_without_cause_has_no_cause_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const err = new Error('Error');
          checkEval(typeof err.cause, "undefined");
        

;__ce.end(undefined);
