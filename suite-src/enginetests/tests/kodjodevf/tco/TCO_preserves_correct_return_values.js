/*---
description: js_interpreter tco::TCO_preserves_correct_return_values
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [onlyStrict]
---*/
          "use strict";
          function fib(n, a, b) {
            if (a === undefined) { a = 0; b = 1; }
            if (n === 0) return a;
            return fib(n - 1, b, a + b);
          }
          checkEval(fib(50), "12586269025");
        

;__ce.end(undefined);
