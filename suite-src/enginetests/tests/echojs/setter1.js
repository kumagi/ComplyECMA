/*---
description: echojs setter1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = Object.create(null);

Object.defineProperty(a, "foo", {
    set: function (v) {
        console.log("foo being set to " + v);
    },
});

a.foo = 5;
a.foo = "hi";

;__ce.end("foo being set to 5\nfoo being set to hi\n");
