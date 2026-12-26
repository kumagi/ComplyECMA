/*---
description: js_interpreter bitwise_operators::Check_if_bit_is_set
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function isBitSet(num, bit) {
            return (num & (1 << bit)) !== 0;
          }
          checkEval([isBitSet(0b1010, 0), isBitSet(0b1010, 1), isBitSet(0b1010, 2), isBitSet(0b1010, 3)], "false,true,false,true");
        

;__ce.end(undefined);
