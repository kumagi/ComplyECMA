/*---
description: yantra es5/Array/keys.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const elements = ['Fire', 'Air', 'Water'];

assert.strictEqual(Array.from(elements.keys()).join(";"), "0;1;2");
;__ce.end(undefined);
