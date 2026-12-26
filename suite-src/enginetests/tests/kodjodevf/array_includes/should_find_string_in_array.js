/*---
description: js_interpreter array_includes::should_find_string_in_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = ["apple", "banana", "cherry"];
          checkEval(arr.includes("banana"), "true");
        

;__ce.end(undefined);
