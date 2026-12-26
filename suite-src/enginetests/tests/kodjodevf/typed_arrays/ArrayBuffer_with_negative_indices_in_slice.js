/*---
description: js_interpreter typed_arrays::ArrayBuffer_with_negative_indices_in_slice
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(16);
          var sliced = buffer.slice(-8, -4);
          checkEval(sliced.byteLength, "4");
        

;__ce.end(undefined);
