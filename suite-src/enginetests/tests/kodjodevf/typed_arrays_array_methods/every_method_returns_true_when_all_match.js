/*---
description: js_interpreter typed_arrays_array_methods::every_method_returns_true_when_all_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint8Array([2, 4, 6, 8]);
        const allEven = arr.every(function(x) {
          return x % 2 === 0;
        });
        checkEval(allEven, "true");
      

;__ce.end(undefined);
