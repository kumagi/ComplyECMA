/*---
description: js_interpreter array_callbacks_formal::Array_prototype_map_with_transformation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [1, 2, 3];
        checkEval(arr.map(function(x) {
          return x * 2;
        }), "2,4,6");
      

;__ce.end(undefined);
