/*---
description: js_interpreter object_methods::Object_methods_with_arrays
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let arr = [1, 2, 3];
          let keys = Object.keys(arr);
          // Arrays have numeric indices as properties
          checkEval(keys.length >= 3, "true");
        

;__ce.end(undefined);
