/*---
description: js_interpreter bitwise_operators::XOR_swap_without_temp_variable
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let a = 5;
          let b = 10;
          a = a ^ b;
          b = a ^ b; // b = (a ^ b) ^ b = a
          a = a ^ b; // a = (a ^ b) ^ a = b
          checkEval([a, b], "10,5");
        

;__ce.end(undefined);
