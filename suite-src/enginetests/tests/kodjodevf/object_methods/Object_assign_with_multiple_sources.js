/*---
description: js_interpreter object_methods::Object_assign_with_multiple_sources
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let target = {a: 1};
          let source1 = {b: 2};
          let source2 = {c: 3};
          Object.assign(target, source1, source2);
          checkEval(target.c, "3");
        

;__ce.end(undefined);
