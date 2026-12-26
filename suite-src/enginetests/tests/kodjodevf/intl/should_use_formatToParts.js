/*---
description: js_interpreter intl::should_use_formatToParts
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
          const date = new Date(2024, 0, 15);
          const formatter = new Intl.DateTimeFormat('en-US');
          const parts = formatter.formatToParts(date);
          checkEval(parts.length > 0, "true");
        
});

testCase(3, function () {
          const lf = new Intl.ListFormat('en-US');
          const parts = lf.formatToParts(['a', 'b', 'c']);
          checkEval(parts.length > 0, "true");
        
});

;__ce.end(undefined);
