/*---
description: js_interpreter bitwise_operators::Clear_specific_bit
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function clearBit(num, bit) {
            return num & ~(1 << bit);
          }
          checkEval(clearBit(0b1111, 2), "11");
        

;__ce.end(undefined);
