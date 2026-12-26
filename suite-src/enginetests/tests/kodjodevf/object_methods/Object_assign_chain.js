/*---
description: js_interpreter object_methods::Object_assign_chain
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let result = Object.assign({}, {a: 1}, {b: 2}, {c: 3});
          checkEval(Object.keys(result).length, "3");
        

;__ce.end(undefined);
