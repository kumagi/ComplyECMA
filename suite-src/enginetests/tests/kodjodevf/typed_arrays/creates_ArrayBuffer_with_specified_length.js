/*---
description: js_interpreter typed_arrays::creates_ArrayBuffer_with_specified_length
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(8);
          checkEval(buffer.byteLength, "8");
        

;__ce.end(undefined);
