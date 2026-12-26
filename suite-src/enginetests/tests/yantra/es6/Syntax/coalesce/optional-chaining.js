/*---
description: yantra es6/Syntax/coalesce/optional-chaining.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = null;
assert.strictEqual(undefined, a?.b);
assert.strictEqual(undefined, a?.b?.c);
a = {};
a.b = null;

assert.strictEqual(null, a?.b);
assert.strictEqual(undefined, a?.b?.c);
;__ce.end(undefined);
