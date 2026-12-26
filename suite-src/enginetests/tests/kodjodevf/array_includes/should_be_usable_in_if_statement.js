/*---
description: js_interpreter array_includes::should_be_usable_in_if_statement
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          let found = false;
          if (arr.includes(2)) {
            found = true;
          }
          checkEval(found, "true");
        

;__ce.end(undefined);
