/*---
description: js_interpreter object_methods::Object_isFrozen_on_regular_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {a: 1};
          checkEval(Object.isFrozen(obj), "false");
        

;__ce.end(undefined);
