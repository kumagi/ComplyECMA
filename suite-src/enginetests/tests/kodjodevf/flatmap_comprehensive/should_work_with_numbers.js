/*---
description: js_interpreter flatmap_comprehensive::should_work_with_numbers
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        const result = arr.flatMap(x => [x, x * 2]);
        checkEval(JSON.stringify(result), "[1,2,2,4,3,6]");
      

;__ce.end(undefined);
