/*---
description: yantra es5/Objects/Date/setUTCMonth.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let event = new Date('December 31, 1975 23:15:30 GMT-3:00');

//console.log(event.toUTCString());
// Thu, 01 Jan 1976 02:15:30 GMT

assert.strictEqual(0, event.getUTCMonth());
// expected output: 0

let n = event.setUTCMonth(11);

assert.strictEqual(218254530000, n);
//console.log(event.toUTCString());
// expected output: Wed, 01 Dec 1976 02:15:30 GMT
;__ce.end(undefined);
