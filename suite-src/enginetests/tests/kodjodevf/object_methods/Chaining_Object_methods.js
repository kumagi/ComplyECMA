/*---
description: js_interpreter object_methods::Chaining_Object_methods
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {a: 1, b: 2, c: 3};
          let keys = Object.keys(obj);
          let values = Object.values(obj);
          checkEval(keys.length === values.length, "true");
        

;__ce.end(undefined);
