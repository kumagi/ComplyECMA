/*---
description: js_interpreter es2021_features::replaceAll_with_string_pattern_and_string_replacement
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const str = "hello world, hello universe";
        checkEval(str.replaceAll("hello", "goodbye"), "goodbye world, goodbye universe");
      

;__ce.end(undefined);
