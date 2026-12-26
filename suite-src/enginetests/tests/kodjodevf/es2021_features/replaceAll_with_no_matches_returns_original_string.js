/*---
description: js_interpreter es2021_features::replaceAll_with_no_matches_returns_original_string
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        checkEval("hello".replaceAll("xyz", "abc"), "hello");
      

;__ce.end(undefined);
