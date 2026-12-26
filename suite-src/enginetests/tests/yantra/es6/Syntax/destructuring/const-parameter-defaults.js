/*---
description: yantra es6/Syntax/destructuring/const-parameter-defaults.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
const add = ({ a = 1 }) => {
    return a + a;
}

assert.strictEqual(4, add({ a: 2 }));
assert.strictEqual(2, add({}));

function addAll([a = 2, b = 2, c = 2] = [1, 1, 1]) {
    return a + b + c;
}

assert.strictEqual(6, addAll([1, 2, 3]));
assert.strictEqual(6, addAll([]));
assert.strictEqual(3, addAll());
;__ce.end(undefined);
