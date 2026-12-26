/*---
description: yantra es5/Objects/Date/getMinutes.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
//Thu Oct 08 2020 17:29:34 GMT+0530 (India Standard Time)
let day = new Date(1602158374106);
let mins = day.getMinutes();

// Date.prototype.getDay.call(birthday);
assert.strictEqual(mins, 29);

assert.strictEqual(0, day.getMinutes.length);

//"new Date('24 Apr 2010 23:59:57')
day = new Date(1272133797000);
mins = day.getMinutes();
assert.strictEqual(mins, 59);

;__ce.end(undefined);
