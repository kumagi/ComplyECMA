/*---
description: js_interpreter typed_arrays_array_methods::findIndex_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint8Array([10, 20, 30, 40, 50]);
        const index = arr.findIndex(function(x) {
          return x === 30;
        });
        checkEval(index, "2");
      

;__ce.end(undefined);
