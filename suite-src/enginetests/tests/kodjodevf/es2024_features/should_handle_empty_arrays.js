/*---
description: js_interpreter es2024_features::should_handle_empty_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
        const grouped = Object.groupBy([], x => x);
        checkEval(Object.keys(grouped).length, "0");
      
});

testCase(1, function () {
        const grouped = Map.groupBy([], x => x);
        checkEval(grouped.size, "0");
      
});

;__ce.end(undefined);
