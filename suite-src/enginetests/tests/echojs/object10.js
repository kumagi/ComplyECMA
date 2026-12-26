/*---
description: echojs object10.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
if (typeof console == "object") var print = console.log;

var a = { b: 5 };

Object.defineProperty(a, "b", {
    get: function () {
        return 15;
    },
});

console.log(a.b);

;__ce.end("15\n");
