/*---
description: js_interpreter typed_arrays::ArrayBuffer_slice_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(16);
          var sliced = buffer.slice(4, 12);
          checkEval(sliced.byteLength, "8");
        

;__ce.end(undefined);
