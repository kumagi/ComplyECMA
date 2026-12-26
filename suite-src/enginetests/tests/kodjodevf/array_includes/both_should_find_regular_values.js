/*---
description: js_interpreter array_includes::both_should_find_regular_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const includesResult = arr.includes(2);
          const indexOfResult = arr.indexOf(2);
          checkEval(includesResult && indexOfResult === 1, "true");
        

;__ce.end(undefined);
