/*---
description: js_interpreter assignment_operators::assignment_with_complex_expressions
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          var a = 5;
          var b = 3;
          a += b * 2; // a = 5 + (3 * 2) = 11
          checkEval(a, "11");
        

;__ce.end(undefined);
