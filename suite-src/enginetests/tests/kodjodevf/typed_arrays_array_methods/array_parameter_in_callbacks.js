/*---
description: js_interpreter typed_arrays_array_methods::array_parameter_in_callbacks
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint8Array([5, 10, 15]);
        let arrayRef = null;
        arr.forEach(function(value, index, array) {
          if (index === 0) {
            arrayRef = array;
          }
        });
        checkEval(arrayRef.length, "3");
      

;__ce.end(undefined);
