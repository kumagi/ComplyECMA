/*---
description: yantra es5/Objects/Date/getUTCDay.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let date1 = new Date('August 19, 1975 23:15:30 GMT+11:00');
let date2 = new Date('August 19, 1975 23:15:30 GMT-11:00');

// Tuesday
assert.strictEqual(2, date1.getUTCDay());
// expected output: 2

// Wednesday
assert.strictEqual(3, date2.getUTCDay());
// expected output: 3
;__ce.end(undefined);
