/*---
description: js_interpreter es2019_features::should_handle_empty_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          const arr = [[], [[]], [[], [[]]]];
          const result = arr.flat(Infinity);
          checkEval(JSON.stringify(result), "[]");
        
});

testCase(1, function () {
          const arr = [];
          const result = arr.flatMap(x => [x, x * 2]);
          checkEval(JSON.stringify(result), "[]");
        
});

;__ce.end(undefined);
