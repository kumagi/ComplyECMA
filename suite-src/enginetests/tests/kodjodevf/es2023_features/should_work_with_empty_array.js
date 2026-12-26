/*---
description: js_interpreter es2023_features::should_work_with_empty_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
        const arr = [];
        const reversed = arr.toReversed();
        checkEval(reversed.length, "0");
      
});

testCase(1, function () {
        const arr = [];
        checkEval(JSON.stringify(arr.toSorted()), "[]");
      
});

testCase(2, function () {
        const arr = [];
        checkEval(JSON.stringify(arr.toSpliced(0, 0, 1, 2, 3)), "[1,2,3]");
      
});

;__ce.end(undefined);
