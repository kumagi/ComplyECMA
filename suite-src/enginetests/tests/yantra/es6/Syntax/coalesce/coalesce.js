/*---
description: yantra es6/Syntax/coalesce/coalesce.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = null;

assert.strictEqual(null, a ?? null);
assert.strictEqual(1, a ?? 1);

a = "";
assert.strictEqual("", a ?? "a");
;__ce.end(undefined);
