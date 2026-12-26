/*---
description: yantra es5/Objects/Date/getUTCMonth.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let date1 = new Date('December 31, 1975, 23:15:30 GMT+11:00');
let date2 = new Date('December 31, 1975, 23:15:30 GMT-11:00');

// December
assert.strictEqual(11, date1.getUTCMonth());
// expected output: 11

// January
assert.strictEqual(0, date2.getUTCMonth());
// expected output: 0
;__ce.end(undefined);
