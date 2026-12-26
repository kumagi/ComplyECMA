/*---
description: yantra es5/Array/forEach.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];

var b = [];

a.forEach((item, i) => b.push(item * i));

assert.strictEqual("0,2,6", b.join());
;__ce.end(undefined);
