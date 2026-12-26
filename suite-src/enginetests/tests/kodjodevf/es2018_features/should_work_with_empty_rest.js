/*---
description: js_interpreter es2018_features::should_work_with_empty_rest
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const obj = { a: 1 };
          const { a, ...rest } = obj;
          checkEval(Object.keys(rest).length, "0");
        

;__ce.end(undefined);
