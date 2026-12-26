/*---
description: js_interpreter array_callbacks_formal::Array_callbacks_with_arrow_functions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [1, 2, 3];
        checkEval(arr.map(x => x * 3), "3,6,9");
      

;__ce.end(undefined);
