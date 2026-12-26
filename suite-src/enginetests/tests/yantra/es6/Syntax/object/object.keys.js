/*---
description: yantra es6/Syntax/object/object.keys.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var result = Object.keys({ 100: 'a', 2: 'b', 7: 'c' });
assert.strictEqual(result.toString(), "2,7,100");

;__ce.end(undefined);
