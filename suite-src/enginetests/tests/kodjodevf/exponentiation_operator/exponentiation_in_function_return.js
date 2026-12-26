/*---
description: js_interpreter exponentiation_operator::exponentiation_in_function_return
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function power(base, exp) {
          return base ** exp;
        }
        checkEval(power(3, 4), "81");
      

;__ce.end(undefined);
