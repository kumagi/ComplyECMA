/*---
description: js_interpreter object_methods::Object_seal_returns_same_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = {a: 1};
          let sealed = Object.seal(obj);
          checkEval(sealed === obj, "true");
        

;__ce.end(undefined);
