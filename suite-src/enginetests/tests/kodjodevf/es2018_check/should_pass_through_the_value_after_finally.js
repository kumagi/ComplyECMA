/*---
description: js_interpreter es2018_check::should_pass_through_the_value_after_finally
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let result = 0;
          Promise.resolve(42)
            .finally(() => { result = 100; })
            .then(value => value + result);
          checkEval(142, "142"); // Expected: 42 + 100
        

;__ce.end(undefined);
