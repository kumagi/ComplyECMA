/*---
description: js_interpreter object_methods::Object_assign_overwrites_properties
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let target = {a: 1};
          let source = {a: 2};
          Object.assign(target, source);
          checkEval(target.a, "2");
        

;__ce.end(undefined);
