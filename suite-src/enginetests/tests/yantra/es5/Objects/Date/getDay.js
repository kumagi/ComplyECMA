/*---
description: yantra es5/Objects/Date/getDay.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
//const birthday = new Date('August 19, 1975 23:15:30');
let birthday = new Date(1602060788968);
let date1 = birthday.getDay();
// Date.prototype.getDay.call(birthday);
assert.strictEqual(date1, 3);

assert.strictEqual(0, birthday.getDay.length);

;__ce.end(undefined);
