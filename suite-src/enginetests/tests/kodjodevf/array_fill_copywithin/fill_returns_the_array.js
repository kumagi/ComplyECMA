/*---
description: js_interpreter array_fill_copywithin::fill_returns_the_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [1, 2, 3];
        var result = arr.fill(0);
        checkEval(result === arr, "true");
      

;__ce.end(undefined);
