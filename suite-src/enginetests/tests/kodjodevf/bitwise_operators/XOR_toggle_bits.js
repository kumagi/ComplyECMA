/*---
description: js_interpreter bitwise_operators::XOR_toggle_bits
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          let value = 0b1010;
          value = value ^ 0b1111; // Toggle all 4 bits
          checkEval(value, "5");
        

;__ce.end(undefined);
