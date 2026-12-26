/*---
description: js_interpreter exponentiation_operator::exponentiation_assignment_with_object_property
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = { value: 2 };
        obj.value **= 3;
        checkEval(obj.value, "8");
      

;__ce.end(undefined);
