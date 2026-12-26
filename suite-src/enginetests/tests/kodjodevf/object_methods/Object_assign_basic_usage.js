/*---
description: js_interpreter object_methods::Object_assign_basic_usage
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let target = {a: 1};
          let source = {b: 2};
          Object.assign(target, source);
          checkEval(target.b, "2");
        

;__ce.end(undefined);
