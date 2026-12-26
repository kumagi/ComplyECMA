/*---
description: js_interpreter typed_arrays_array_methods::some_method_returns_true_when_at_least_one_matches
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Uint16Array([1, 3, 5, 8]);
        const hasEven = arr.some(function(x) {
          return x % 2 === 0;
        });
        checkEval(hasEven, "true");
      

;__ce.end(undefined);
