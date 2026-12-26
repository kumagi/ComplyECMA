/*---
description: js_interpreter array_includes::includes_returns_boolean_indexOf_returns_number
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, 2, 3];
          const includesResult = arr.includes(2);
          const indexOfResult = arr.indexOf(2);
          checkEval(typeof includesResult === "boolean" && typeof indexOfResult === "number", "true");
        

;__ce.end(undefined);
