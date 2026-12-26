/*---
description: js_interpreter es2022_complete::error_chain_depth_3
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const e1 = new Error('Level 1');
          const e2 = new TypeError('Level 2', { cause: e1 });
          const e3 = new ReferenceError('Level 3', { cause: e2 });
          checkEval(e3.cause.name + '|' + e3.cause.cause.message, "TypeError|Level 1");
        

;__ce.end(undefined);
