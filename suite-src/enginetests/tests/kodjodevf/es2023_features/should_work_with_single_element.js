/*---
description: js_interpreter es2023_features::should_work_with_single_element
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [42];
        checkEval(JSON.stringify(arr.toReversed()), "[42]");
      

;__ce.end(undefined);
