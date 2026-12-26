/*---
description: js_interpreter flatmap_comprehensive::should_work_with_mixed_return_types
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        const result = arr.flatMap(x => x === 2 ? [x, x + 10, x + 20] : [x]);
        checkEval(JSON.stringify(result), "[1,2,12,22,3]");
      

;__ce.end(undefined);
