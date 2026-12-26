/*---
description: yantra es5/Array/push.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var animals = ['pigs', 'goats', 'sheep'];
var count = animals.push("cows");

assert.strictEqual(count, 4);

assert.strictEqual(animals[3], "cows");

count = animals.push('chickens', 'cats', 'dogs');

assert.strictEqual(count, 7);

assert.strictEqual(animals[5], "cats");

var a = {};

Array.prototype.push.call(a, 1);

assert.strictEqual(a.length, 1);
assert.strictEqual(a[0], 1);
;__ce.end(undefined);
