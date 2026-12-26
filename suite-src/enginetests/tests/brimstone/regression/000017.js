/*---
description: brimstone regression/000017.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

const arrayLike = { length: 1e100 };

assert.throws(RangeError, () => Function.prototype.apply(() => {}, arrayLike));
assert.throws(RangeError, () => Reflect.apply(() => {}, undefined, arrayLike));
assert.throws(RangeError, () => Reflect.construct(Object, arrayLike));
assert.throws(RangeError, () => Reflect.ownKeys(new Proxy({}, { ownKeys: () => arrayLike })));