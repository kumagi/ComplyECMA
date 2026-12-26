/*---
description: js_interpreter bitwise_operators::AND_in_expression
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const flags = 0b1111;
          const mask = 0b1010;
          const result = flags & mask;
          checkEval(result, "10");
        

;__ce.end(undefined);
