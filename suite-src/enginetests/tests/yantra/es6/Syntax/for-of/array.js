/*---
description: yantra es6/Syntax/for-of/array.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
let a = [1,2,3];

let b = [];
for(let n of a) {
    b.push(n);
}

assert.strictEqual("1,2,3", b.toString());

b = [];

for (let n of a) {
    b.push(() => n);
}

b = b.map(n => n());
assert.strictEqual("1,2,3", b.toString());

a = [[1, 1], [2, 2], [3, 3]];
b = [];
for (let [n, m] of a) {
    b.push(() => n + m);
}
b = b.map(n => n());
assert.strictEqual("2,4,6", b.toString());

a = [{ n: 1, m: 1 }, { n: 2, m: 2 }, { n: 3, m: 3 }];
b = [];
for (let { n, m } of a) {
    b.push(() => n + m);
}
b = b.map(n => n());
assert.strictEqual("2,4,6", b.toString());

;__ce.end(undefined);
