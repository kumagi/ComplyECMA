/*---
description: js_interpreter flatmap_comprehensive::should_handle_non_array_return_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3];
        const result = arr.flatMap(x => x * 2);
        checkEval(JSON.stringify(result), "[2,4,6]");
      

;__ce.end(undefined);
