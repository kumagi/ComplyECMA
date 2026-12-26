/*---
description: js_interpreter es2023_features::should_use_default_alphabetic_sort
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['banana', 'apple', 'cherry', 'date'];
        checkEval(JSON.stringify(arr.toSorted()), "[\"apple\",\"banana\",\"cherry\",\"date\"]");
      

;__ce.end(undefined);
