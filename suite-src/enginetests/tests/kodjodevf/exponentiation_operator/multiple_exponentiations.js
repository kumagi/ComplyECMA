/*---
description: js_interpreter exponentiation_operator::multiple_exponentiations
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        const result = 2 ** 2 ** 2 ** 2;
        checkEval(result, "65536");
      

;__ce.end(undefined);
