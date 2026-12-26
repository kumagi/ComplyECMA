/*---
description: yantra es5/Objects/Date/toString.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let event = new Date('August 19, 1975 23:15:30');
n = event.toString();
console.log(n);
assert.strictEqual("Tue Aug 19 1975 23:15:30 GMT+0530 (India Standard Time)",event.toString());
;__ce.end(undefined);
