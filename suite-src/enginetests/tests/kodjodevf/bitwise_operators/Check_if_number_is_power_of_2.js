/*---
description: js_interpreter bitwise_operators::Check_if_number_is_power_of_2
info: source=js_interpreter license=MIT rev=be7d1c1f
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
          function isPowerOf2(n) {
            return n > 0 && (n & (n - 1)) === 0;
          }
          checkEval([isPowerOf2(16), isPowerOf2(15), isPowerOf2(64), isPowerOf2(63)], "true,false,true,false");
        

;__ce.end(undefined);
