/*---
description: yantra es5/Syntax/Operators/logical.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
assert(false === false);

assert((false && {}) === false);

assert((0 && {}) === 0);

assert.strictEqual(typeof (0 || {}), "object");

assert.strictEqual(typeof (1 && {}), "object");

assert.strictEqual((1 && null), null);

assert.strictEqual((1 || null), 1);
;__ce.end(undefined);
