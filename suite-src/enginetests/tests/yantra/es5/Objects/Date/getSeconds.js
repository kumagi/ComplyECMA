/*---
description: yantra es5/Objects/Date/getSeconds.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
//Thu Oct 08 2020 17:29:34 GMT+0530 (India Standard Time)
let day = new Date(1602158374106);
let m = day.getSeconds();


assert.strictEqual(m, 34); 
//"new Date('24 Apr 2010 23:59:57')
day = new Date(1272133797000);
m = day.getSeconds();
assert.strictEqual(m, 57); 

assert.strictEqual(0, day.getSeconds.length);

;__ce.end(undefined);
