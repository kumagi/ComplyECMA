/*---
description: yantra es6/Syntax/template-string/simple.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var b = { name: "Test", email: "test@test.com" };
var a = `My email is ${b.name}<${b.email}>`;
assert.strictEqual("My email is Test<test@test.com>", a);

var c = `\\a`;
assert.strictEqual("\\a", c);
;__ce.end(undefined);
