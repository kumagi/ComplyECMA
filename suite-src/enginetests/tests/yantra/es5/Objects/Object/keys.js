/*---
description: yantra es5/Objects/Object/keys.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [1, , 3];

var k = Object.keys(a).join();

assert.strictEqual(k, "0,2");
;__ce.end(undefined);
