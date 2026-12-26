/*---
description: js_interpreter typed_arrays_array_methods::forEach_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint8Array([1, 2, 3, 4, 5]);
        let sum = 0;
        arr.forEach(function(value, index) {
          sum += value;
        });
        checkEval(sum, "15");
      

;__ce.end(undefined);
