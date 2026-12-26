/*---
description: js_interpreter array_includes::should_not_find_number_1_when_looking_for_string_1
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = ["1", "2", "3"];
          checkEval(arr.includes(1), "false");
        

;__ce.end(undefined);
