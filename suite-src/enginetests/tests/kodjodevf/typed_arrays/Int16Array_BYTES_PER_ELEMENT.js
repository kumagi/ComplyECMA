/*---
description: js_interpreter typed_arrays::Int16Array_BYTES_PER_ELEMENT
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Int16Array(4);
          checkEval(arr.BYTES_PER_ELEMENT, "2");
        

;__ce.end(undefined);
