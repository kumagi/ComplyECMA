/*---
description: yantra es5/Objects/Date/utc.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let a = Date.UTC(96, 1, 2, 3, 4, 5);

assert.strictEqual(a, 823230245000);

a = Date.UTC(1996, 1, 2, 3, 4, 5);

assert.strictEqual(a, 823230245000);

;__ce.end(undefined);
