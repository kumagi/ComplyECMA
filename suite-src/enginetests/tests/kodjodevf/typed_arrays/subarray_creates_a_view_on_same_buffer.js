/*---
description: js_interpreter typed_arrays::subarray_creates_a_view_on_same_buffer
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr1 = new Uint8Array([1, 2, 3, 4, 5]);
          var arr2 = arr1.subarray(1, 4);
          checkEval(arr2.length, "3");
        

;__ce.end(undefined);
