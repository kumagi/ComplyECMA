/*---
description: js_interpreter es2019_features::should_handle_string_with_only_whitespace
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          const str = '   ';
          checkEval(str.trimStart(), "");
        
});

testCase(1, function () {
          const str = '   ';
          checkEval(str.trimEnd(), "");
        
});

;__ce.end(undefined);
