/*---
description: js_interpreter es2023_features::should_replace_single_element
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['a', 'b', 'c'];
        checkEval(JSON.stringify(arr.toSpliced(1, 1, 'X')), "[\"a\",\"X\",\"c\"]");
      

;__ce.end(undefined);
