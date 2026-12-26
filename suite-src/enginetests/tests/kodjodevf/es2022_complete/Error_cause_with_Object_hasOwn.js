/*---
description: js_interpreter es2022_complete::Error_cause_with_Object_hasOwn
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const cause = new Error('Cause');
          const err = new Error('Error', { cause: cause });
          checkEval(Object.hasOwn(err, 'cause'), "true");
        

;__ce.end(undefined);
