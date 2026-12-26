/*---
description: js_interpreter array_callbacks_formal::Array_prototype_filter_with_condition
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [1, 2, 3, 4, 5];
        checkEval(arr.filter(function(x) {
          return x > 2;
        }), "3,4,5");
      

;__ce.end(undefined);
