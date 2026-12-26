/*---
description: js_interpreter typed_arrays_array_methods::forEach_with_thisArg
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Int8Array([1, 2, 3]);
        const context = { multiplier: 2 };
        let result = 0;
        arr.forEach(function(value) {
          result += value * this.multiplier;
        }, context);
        checkEval(result, "12");
      

;__ce.end(undefined);
