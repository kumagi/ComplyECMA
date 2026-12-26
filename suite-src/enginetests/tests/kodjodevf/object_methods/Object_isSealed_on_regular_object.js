/*---
description: js_interpreter object_methods::Object_isSealed_on_regular_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {a: 1};
          checkEval(Object.isSealed(obj), "false");
        

;__ce.end(undefined);
