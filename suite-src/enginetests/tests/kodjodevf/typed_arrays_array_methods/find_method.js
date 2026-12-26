/*---
description: js_interpreter typed_arrays_array_methods::find_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Float64Array([1.5, 2.5, 3.5, 4.5, 5.5]);
        const found = arr.find(function(x) {
          return x > 3;
        });
        checkEval(found, "3.5");
      

;__ce.end(undefined);
