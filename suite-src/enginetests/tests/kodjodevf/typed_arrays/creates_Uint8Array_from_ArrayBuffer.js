/*---
description: js_interpreter typed_arrays::creates_Uint8Array_from_ArrayBuffer
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(16);
          var arr = new Uint8Array(buffer, 4, 8);
          checkEval(arr.length, "8");
        

;__ce.end(undefined);
