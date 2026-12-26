/*---
description: js_interpreter es2023_features::should_find_last_occurrence_in_duplicates
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = ['a', 'b', 'c', 'b', 'a'];
        checkEval(arr.findLastIndex(x => x === 'b'), "3");
      

;__ce.end(undefined);
