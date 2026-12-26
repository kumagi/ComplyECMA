/*---
description: js_interpreter es2023_features::should_work_with_thisArg
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
        const context = {threshold: 3};
        const arr = [1, 2, 3, 4, 5];
        checkEval(arr.findLast(function(x) {
          return x > this.threshold;
        }, context), "5");
      
});

testCase(1, function () {
        const context = {max: 3};
        const arr = [1, 2, 3, 4, 5, 2];
        checkEval(arr.findLastIndex(function(x) {
          return x <= this.max;
        }, context), "5");
      
});

;__ce.end(undefined);
