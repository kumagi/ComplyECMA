/*---
description: js_interpreter typed_arrays::subarray_with_negative_indices
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr1 = new Uint8Array([1, 2, 3, 4, 5]);
          var arr2 = arr1.subarray(-3, -1);
          checkEval(arr2.length, "2");
        

;__ce.end(undefined);
