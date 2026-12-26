/*---
description: js_interpreter object_methods::Object_freeze_returns_same_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {a: 1};
          let frozen = Object.freeze(obj);
          checkEval(frozen === obj, "true");
        

;__ce.end(undefined);
