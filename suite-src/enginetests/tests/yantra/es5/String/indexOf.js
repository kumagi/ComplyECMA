/*---
description: yantra es5/String/indexOf.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = "akash";
assert.strictEqual(1, a.indexOf("k"));
assert.strictEqual(2, a.indexOf("a", 2));

assert.strictEqual(-1, a.indexOf(null));
;__ce.end(undefined);
