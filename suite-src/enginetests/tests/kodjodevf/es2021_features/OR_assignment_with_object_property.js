/*---
description: js_interpreter es2021_features::OR_assignment_with_object_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {};
        obj.a ||= 10;
        checkEval(obj.a, "10");
      

;__ce.end(undefined);
