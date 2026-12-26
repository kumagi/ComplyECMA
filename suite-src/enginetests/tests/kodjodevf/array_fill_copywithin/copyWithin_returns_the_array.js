/*---
description: js_interpreter array_fill_copywithin::copyWithin_returns_the_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [1, 2, 3];
        var result = arr.copyWithin(0, 1);
        checkEval(result === arr, "true");
      

;__ce.end(undefined);
