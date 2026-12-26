/*---
description: js_interpreter exponentiation_operator::exponentiation_assignment_with_array_element
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const arr = [2, 3, 4];
        arr[1] **= 2;
        checkEval(arr[1], "9");
      

;__ce.end(undefined);
