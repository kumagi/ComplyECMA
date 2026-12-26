/*---
description: js_interpreter exponentiation_operator::fibonacci_using_exponentiation
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
        function fibonacci(n) {
          const phi = (1 + 5 ** 0.5) / 2;
          return Math.round((phi ** n) / 5 ** 0.5);
        }
        checkEval(fibonacci(10), "55");
      

;__ce.end(undefined);
