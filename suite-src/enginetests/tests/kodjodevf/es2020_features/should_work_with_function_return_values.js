/*---
description: js_interpreter es2020_features::should_work_with_function_return_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          function getUser() {
            return { name: 'Bob' };
          }
          const value = getUser()?.name;
          checkEval(value, "Bob");
        
});

testCase(1, function () {
          function getValue() { return undefined; }
          const result = getValue() ?? 'fallback';
          checkEval(result, "fallback");
        
});

;__ce.end(undefined);
