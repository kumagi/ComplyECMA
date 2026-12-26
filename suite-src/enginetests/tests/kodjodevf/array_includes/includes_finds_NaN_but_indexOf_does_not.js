/*---
description: js_interpreter array_includes::includes_finds_NaN_but_indexOf_does_not
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const arr = [1, NaN, 3];
          const includesResult = arr.includes(NaN);
          const indexOfResult = arr.indexOf(NaN);
          checkEval(includesResult && indexOfResult === -1, "true");
        

;__ce.end(undefined);
