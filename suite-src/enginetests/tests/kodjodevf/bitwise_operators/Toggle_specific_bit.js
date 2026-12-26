/*---
description: js_interpreter bitwise_operators::Toggle_specific_bit
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function toggleBit(num, bit) {
            return num ^ (1 << bit);
          }
          checkEval([toggleBit(0b1010, 0), toggleBit(0b1010, 1)], "11,8");
        

;__ce.end(undefined);
