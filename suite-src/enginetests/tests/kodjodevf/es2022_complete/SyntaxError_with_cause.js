/*---
description: js_interpreter es2022_complete::SyntaxError_with_cause
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const cause = new Error('Parse failed');
          const err = new SyntaxError('Syntax error', { cause: cause });
          checkEval(err.cause.message, "Parse failed");
        

;__ce.end(undefined);
