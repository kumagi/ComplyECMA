/*---
description: js_interpreter typed_arrays_array_methods::reduce_method_with_initial_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Int32Array([1, 2, 3, 4, 5]);
        const sum = arr.reduce(function(acc, val) {
          return acc + val;
        }, 0);
        checkEval(sum, "15");
      

;__ce.end(undefined);
