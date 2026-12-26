/*---
description: js_interpreter typed_arrays_array_methods::some_method_returns_false_when_none_match
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = new Int16Array([1, 3, 5, 7]);
        const hasEven = arr.some(function(x) {
          return x % 2 === 0;
        });
        checkEval(hasEven, "false");
      

;__ce.end(undefined);
