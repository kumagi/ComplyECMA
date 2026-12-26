/*---
description: js_interpreter array_callbacks_formal::Array_prototype_forEach_with_index_and_array_parameters
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var results = [];
        var arr = ["a", "b"];
        arr.forEach(function(item, index, array) {
          results.push(item + index + array.length);
        });
        checkEval(results, "a02,b12");
      

;__ce.end(undefined);
