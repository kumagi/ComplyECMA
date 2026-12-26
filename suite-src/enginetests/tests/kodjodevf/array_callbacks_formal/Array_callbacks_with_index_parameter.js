/*---
description: js_interpreter array_callbacks_formal::Array_callbacks_with_index_parameter
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var arr = [10, 20, 30];
        checkEval(arr.map(function(item, index) {
          return item + index;
        }), "10,21,32");
      

;__ce.end(undefined);
