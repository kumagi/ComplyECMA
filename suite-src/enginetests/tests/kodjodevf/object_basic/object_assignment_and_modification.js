/*---
description: js_interpreter object_basic::object_assignment_and_modification
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        var obj = {x: 10, y: 20};
        obj.x = 100;
        obj.z = 30;
        console.log("x:", obj.x, "y:", obj.y, "z:", obj.z);
        checkEval(obj.x, "100");
      

;__ce.end(undefined);
