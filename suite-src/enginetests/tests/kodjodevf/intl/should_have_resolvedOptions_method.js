/*---
description: js_interpreter intl::should_have_resolvedOptions_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
          const formatter = new Intl.NumberFormat('en-US');
          const options = formatter.resolvedOptions();
          checkEval(options.locale, "en-US");
        
});

testCase(1, function () {
          const formatter = new Intl.DateTimeFormat('en-US');
          const options = formatter.resolvedOptions();
          checkEval(options.locale, "en-US");
        
});

;__ce.end(undefined);
