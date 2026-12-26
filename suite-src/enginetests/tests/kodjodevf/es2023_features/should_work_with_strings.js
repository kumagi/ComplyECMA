/*---
description: js_interpreter es2023_features::should_work_with_strings
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['a', 'b', 'c', 'd'];
        checkEval(JSON.stringify(arr.toReversed()), "[\"d\",\"c\",\"b\",\"a\"]");
      

;__ce.end(undefined);
