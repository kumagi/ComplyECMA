/*---
description: js_interpreter typed_arrays_array_methods::findIndex_method_returns_1_when_not_found
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Int16Array([1, 2, 3]);
        const index = arr.findIndex(function(x) {
          return x > 10;
        });
        checkEval(index, "-1");
      

;__ce.end(undefined);
