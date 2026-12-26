/*---
description: js_interpreter typed_arrays::creates_Int8Array_from_length
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Int8Array(4);
          checkEval(arr.length, "4");
        

;__ce.end(undefined);
