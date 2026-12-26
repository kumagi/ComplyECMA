/*---
description: yantra es5/Objects/Date/getUTCMilliseconds.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let exampleDate = new Date('2018-01-02T03:04:05.678Z'); // 2 January 2018, 03:04:05.678 (UTC)

assert.strictEqual(678, exampleDate.getUTCMilliseconds());
// expected output: 678
;__ce.end(undefined);
