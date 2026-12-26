/*---
description: js_interpreter array_includes::should_distinguish_between_different_string_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = ["hello", "world"];
          checkEval(arr.includes("Hello"), "false");
        

;__ce.end(undefined);
