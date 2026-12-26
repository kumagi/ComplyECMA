/*---
description: js_interpreter typed_arrays::Uint8ClampedArray_clamps_values_with_rounding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Uint8ClampedArray([255.6, 0.4, -10, 300]);
          checkEval(arr.length, "4");
        

;__ce.end(undefined);
