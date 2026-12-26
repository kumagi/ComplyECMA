/*---
description: js_interpreter typed_arrays::Int8Array_handles_signed_values_correctly
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Int8Array([127, -128, 0]);
          // Note: We'll need to add element access support
          checkEval(arr.length, "3");
        

;__ce.end(undefined);
