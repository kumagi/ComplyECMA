/*---
description: js_interpreter es2023_features::should_return_copy_with_element_replaced
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const original = [1, 2, 3, 4, 5];
        const modified = original.with(2, 99);
        checkEval(JSON.stringify({original, modified}), "{\"original\":[1,2,3,4,5],\"modified\":[1,2,99,4,5]}");
      

;__ce.end(undefined);
