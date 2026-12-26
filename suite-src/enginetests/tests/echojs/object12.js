/*---
description: echojs object12.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// regression test for the broken way the compiler was generating object literals
// (where if the object literal had a property key that also existed on
// Object.prototype, it would overwrite the Object.prototype property)

var a = {};
var b = {};

Object.prototype.myFunc = function () {
    console.log("yes way!");
};

a.myFunc();

var c = {
    myFunc: function () {
        console.log("no way!");
    },
};

c.myFunc();

b.myFunc();

;__ce.end("yes way!\nno way!\nyes way!\n");
