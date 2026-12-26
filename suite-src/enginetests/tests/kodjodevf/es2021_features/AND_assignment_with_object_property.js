/*---
description: js_interpreter es2021_features::AND_assignment_with_object_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { a: 1 };
        obj.a &&= 42;
        checkEval(obj.a, "42");
      

;__ce.end(undefined);
