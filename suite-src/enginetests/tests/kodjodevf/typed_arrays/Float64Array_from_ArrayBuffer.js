/*---
description: js_interpreter typed_arrays::Float64Array_from_ArrayBuffer
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var buffer = new ArrayBuffer(32);
          var arr = new Float64Array(buffer);
          checkEval(arr.length, "4");
        

;__ce.end(undefined);
