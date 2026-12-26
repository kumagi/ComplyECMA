/*---
description: js_interpreter exponentiation_operator::exponentiation_in_object_literal
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const obj = {
          square: 5 ** 2,
          cube: 5 ** 3
        };
        checkEval(obj.square + obj.cube, "150");
      

;__ce.end(undefined);
