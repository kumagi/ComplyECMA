/*---
description: yantra es5/Objects/Date/getMonth.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
//Thu Oct 08 2020 17:29:34 GMT+0530 (India Standard Time)
let day = new Date(1602158374106);
let m = day.getMonth();


assert.strictEqual(m, 9); //jan returns 0 in JS but in c# it returns correct 1

assert.strictEqual(0, day.getMonth.length);


;__ce.end(undefined);
