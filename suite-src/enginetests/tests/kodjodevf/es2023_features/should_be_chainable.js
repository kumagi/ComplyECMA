/*---
description: js_interpreter es2023_features::should_be_chainable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
        const arr = [1, 2, 3];
        checkEval(JSON.stringify(arr.toReversed().toReversed()), "[1,2,3]");
      
});

testCase(1, function () {
        const arr = [1, 2, 3, 4, 5];
        checkEval(JSON.stringify(arr.with(0, 10).with(4, 50)), "[10,2,3,4,50]");
      
});

;__ce.end(undefined);
