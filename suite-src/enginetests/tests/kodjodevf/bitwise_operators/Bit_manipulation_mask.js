/*---
description: js_interpreter bitwise_operators::Bit_manipulation_mask
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          const value = 0b11010110;
          const mask = 0b00001111;
          const lower = value & mask;
          const upper = (value >> 4) & mask;
          checkEval([lower, upper], "6,13");
        

;__ce.end(undefined);
