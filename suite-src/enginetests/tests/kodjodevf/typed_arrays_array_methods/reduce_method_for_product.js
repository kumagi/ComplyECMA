/*---
description: js_interpreter typed_arrays_array_methods::reduce_method_for_product
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Float32Array([2, 3, 4]);
        const product = arr.reduce(function(acc, val) {
          return acc * val;
        }, 1);
        checkEval(product, "24");
      

;__ce.end(undefined);
