/*---
description: js_interpreter typed_arrays::copyWithin_copies_elements_within_array
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var arr = new Uint8Array([1, 2, 3, 4, 5]);
          arr.copyWithin(0, 3, 5);
          checkEval(arr.length, "5");
        

;__ce.end(undefined);
