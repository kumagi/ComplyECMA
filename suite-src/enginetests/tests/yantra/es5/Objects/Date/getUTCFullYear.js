/*---
description: yantra es5/Objects/Date/getUTCFullYear.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let date1 = new Date('December 31, 1975, 23:15:30 GMT+11:00');
let date2 = new Date('December 31, 1975, 23:15:30 GMT-11:00');

assert.strictEqual(1975, date1.getUTCFullYear());
// expected output: 1975

assert.strictEqual(1976, date2.getUTCFullYear());
// expected output: 1976
;__ce.end(undefined);
