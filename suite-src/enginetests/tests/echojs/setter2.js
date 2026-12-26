/*---
description: echojs setter2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function f() {}

Object.defineProperty(f.prototype, "foo", {
    get: function () {
        console.log("returning foo");
        return this._foo;
    },
});

var a = new f();
a._foo = 10;

console.log(a.foo);

;__ce.end("returning foo\n10\n");
