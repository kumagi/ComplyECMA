/*---
description: echojs array11.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = { foo: "hi" };
var b = { a: a };
var c = { b: b };
var d = {
    c: function () {
        return c;
    },
};
console.log(0);
console.log(d.c().b.a.foo);

;__ce.end("0\nhi\n");
