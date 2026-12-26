/*---
description: js_interpreter es2023_features::should_iterate_from_end_to_start
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
        const arr = [1, 2, 3, 4, 5];
        const indices = [];
        arr.findLast((x, i) => {
          indices.push(i);
          return x === 2;
        });
        checkEval(JSON.stringify(indices), "[4,3,2,1]");
      
});

testCase(1, function () {
        const arr = [1, 2, 3, 4, 5];
        const indices = [];
        arr.findLastIndex((x, i) => {
          indices.push(i);
          return x === 2;
        });
        checkEval(JSON.stringify(indices), "[4,3,2,1]");
      
});

;__ce.end(undefined);
