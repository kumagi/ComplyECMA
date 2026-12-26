/*---
description: js_interpreter flatmap_comprehensive::should_duplicate_and_transform
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        const result = arr.flatMap(x => [x, x, x]);
        checkEval(JSON.stringify(result), "[1,1,1,2,2,2,3,3,3]");
      

;__ce.end(undefined);
