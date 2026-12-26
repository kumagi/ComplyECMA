/*---
description: js_interpreter typed_arrays::Int8Array_buffer_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Int8Array(4);
          checkEval(arr.buffer.byteLength, "4");
        

;__ce.end(undefined);
