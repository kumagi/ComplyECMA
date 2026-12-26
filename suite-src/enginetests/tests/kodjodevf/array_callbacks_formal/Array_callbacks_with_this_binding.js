/*---
description: js_interpreter array_callbacks_formal::Array_callbacks_with_this_binding
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [1, 2, 3];
        var multiplier = { factor: 5 };
        checkEval(arr.map(function(x) {
          return x * this.factor;
        }, multiplier), "5,10,15");
      

;__ce.end(undefined);
