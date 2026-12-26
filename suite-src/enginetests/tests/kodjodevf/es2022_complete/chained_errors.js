/*---
description: js_interpreter es2022_complete::chained_errors
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const root = new Error('Root cause');
          const middle = new Error('Middle error', { cause: root });
          const top = new Error('Top error', { cause: middle });
          checkEval(top.cause.cause.message, "Root cause");
        

;__ce.end(undefined);
