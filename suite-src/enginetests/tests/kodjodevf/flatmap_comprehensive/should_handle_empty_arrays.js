/*---
description: js_interpreter flatmap_comprehensive::should_handle_empty_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [];
        const result = arr.flatMap(x => [x, x * 2]);
        checkEval(JSON.stringify(result), "[]");
      

;__ce.end(undefined);
