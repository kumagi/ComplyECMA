/*---
description: js_interpreter typed_arrays_array_methods::every_method_returns_false_when_one_does_not_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Int8Array([2, 4, 5, 8]);
        const allEven = arr.every(function(x) {
          return x % 2 === 0;
        });
        checkEval(allEven, "false");
      

;__ce.end(undefined);
