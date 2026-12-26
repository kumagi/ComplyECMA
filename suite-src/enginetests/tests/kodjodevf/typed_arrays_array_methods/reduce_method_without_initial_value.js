/*---
description: js_interpreter typed_arrays_array_methods::reduce_method_without_initial_value
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint32Array([10, 20, 30]);
        const sum = arr.reduce(function(acc, val) {
          return acc + val;
        });
        checkEval(sum, "60");
      

;__ce.end(undefined);
