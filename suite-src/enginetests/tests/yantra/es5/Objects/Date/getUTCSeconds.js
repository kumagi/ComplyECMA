/*---
description: yantra es5/Objects/Date/getUTCSeconds.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let moonLanding = new Date('July 20, 1969, 20:18:04 UTC');

assert.strictEqual(4, moonLanding.getUTCSeconds());
// expected output: 4
;__ce.end(undefined);
