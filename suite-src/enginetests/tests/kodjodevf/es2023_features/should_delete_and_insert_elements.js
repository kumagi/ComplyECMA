/*---
description: js_interpreter es2023_features::should_delete_and_insert_elements
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [1, 2, 3, 4, 5];
        checkEval(JSON.stringify(arr.toSpliced(1, 3, 'a', 'b')), "[1,\"a\",\"b\",5]");
      

;__ce.end(undefined);
