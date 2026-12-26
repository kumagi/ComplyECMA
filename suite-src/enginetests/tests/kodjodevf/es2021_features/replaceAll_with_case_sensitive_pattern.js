/*---
description: js_interpreter es2021_features::replaceAll_with_case_sensitive_pattern
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval("Hello HELLO hello".replaceAll("hello", "hi"), "Hello HELLO hi");
      

;__ce.end(undefined);
