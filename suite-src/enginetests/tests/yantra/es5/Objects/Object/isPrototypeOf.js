/*---
description: yantra es5/Objects/Object/isPrototypeOf.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function Foo() {
};

function Bar() {
};

function Baz() {
};

Bar.prototype = Object.create(Foo.prototype);
Baz.prototype = Object.create(Bar.prototype);

var baz = new Baz();

assert(Baz.prototype.isPrototypeOf(baz));
assert(Bar.prototype.isPrototypeOf(baz));
assert(Foo.prototype.isPrototypeOf(baz));
assert(Object.prototype.isPrototypeOf(baz));
;__ce.end(undefined);
