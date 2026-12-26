/*---
description: js_interpreter es2023_features::should_chain_multiple_non_mutating_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [3, 1, 4, 1, 5, 9, 2, 6];
        const result = arr
          .toSorted((a, b) => a - b)
          .toReversed()
          .toSpliced(0, 2)
          .with(0, 99);
        checkEval(JSON.stringify(result), "[99,4,3,2,1,1]");
      

;__ce.end(undefined);
