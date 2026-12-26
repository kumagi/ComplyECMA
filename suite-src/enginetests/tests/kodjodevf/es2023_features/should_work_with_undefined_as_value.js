/*---
description: js_interpreter es2023_features::should_work_with_undefined_as_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        const modified = arr.with(1, undefined);
        checkEval(modified[1] === undefined, "true");
      

;__ce.end(undefined);
