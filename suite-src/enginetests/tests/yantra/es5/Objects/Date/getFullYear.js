/*---
description: yantra es5/Objects/Date/getFullYear.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
//let a = new Date('24 Apr 2010 23:59:57')
let a = new Date(1272133797000);
//let date = a.getDate();
let year = a.getFullYear();
assert.strictEqual(year, 2010);

;__ce.end(undefined);
