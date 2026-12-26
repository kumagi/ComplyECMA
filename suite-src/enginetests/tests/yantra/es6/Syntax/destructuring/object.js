/*---
description: yantra es6/Syntax/destructuring/object.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = { name: "name", email: "name@email.com" };

var { name, email } = a;

assert.strictEqual("name", name);
assert.strictEqual("name@email.com", email);

var b = { a };

var { a: { name: n1, email: e1 } } = b;

assert.strictEqual("name", n1);
assert.strictEqual("name@email.com", e1);

var { "b": b2 } = { b: 1 };
assert.strictEqual(b2, 1);


;__ce.end(undefined);
