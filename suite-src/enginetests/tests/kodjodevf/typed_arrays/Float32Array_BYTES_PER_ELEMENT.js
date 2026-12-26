/*---
description: js_interpreter typed_arrays::Float32Array_BYTES_PER_ELEMENT
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Float32Array(4);
          checkEval(arr.BYTES_PER_ELEMENT, "4");
        

;__ce.end(undefined);
