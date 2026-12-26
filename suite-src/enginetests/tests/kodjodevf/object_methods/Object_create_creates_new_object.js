/*---
description: js_interpreter object_methods::Object_create_creates_new_object
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let obj = Object.create(null);
          checkEval(typeof obj, "object");
        

;__ce.end(undefined);
