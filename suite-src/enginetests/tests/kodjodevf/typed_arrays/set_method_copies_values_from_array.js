/*---
description: js_interpreter typed_arrays::set_method_copies_values_from_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr1 = new Uint8Array(5);
          var arr2 = new Uint8Array([10, 20, 30]);
          arr1.set(arr2, 1);
          checkEval(arr1.length, "5");
        

;__ce.end(undefined);
