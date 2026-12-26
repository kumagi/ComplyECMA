/*---
description: js_interpreter es2019_features::should_execute_finally_block
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        let result = '';
        try {
          throw new Error('test');
        } catch {
          result += 'catch';
        } finally {
          result += '-finally';
        }
        checkEval(result, "catch-finally");
      

;__ce.end(undefined);
