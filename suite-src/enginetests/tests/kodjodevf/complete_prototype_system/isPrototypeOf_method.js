/*---
description: js_interpreter complete_prototype_system::isPrototypeOf_method
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var parent = {};
          var child = Object.create(parent);
          checkEval(parent.isPrototypeOf(child), "true");
        

;__ce.end(undefined);
