/*---
description: js_interpreter es2023_features::should_replace_at_index_0
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['a', 'b', 'c'];
        checkEval(JSON.stringify(arr.with(0, 'X')), "[\"X\",\"b\",\"c\"]");
      

;__ce.end(undefined);
