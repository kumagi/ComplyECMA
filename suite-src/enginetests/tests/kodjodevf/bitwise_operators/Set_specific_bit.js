/*---
description: js_interpreter bitwise_operators::Set_specific_bit
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function setBit(num, bit) {
            return num | (1 << bit);
          }
          checkEval(setBit(0b1000, 1), "10");
        

;__ce.end(undefined);
