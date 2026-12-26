/*---
description: yantra es5/Objects/Date/setUTCSeconds.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let date1 = new Date('December 31, 1975, 23:15:30 GMT+11:00');

assert.strictEqual(30, date1.getUTCSeconds());
// expected output: 30

date1.setUTCSeconds(39);

assert.strictEqual(39,date1.getUTCSeconds());
// expected output: 39
;__ce.end(undefined);
