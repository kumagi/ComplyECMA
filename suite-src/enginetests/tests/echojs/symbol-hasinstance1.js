/*---
description: echojs symbol-hasinstance1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: none

var a = 2,
    b = function () {};
b[Symbol.hasInstance] = function () {
    a = 4;
    return false;
};
({}) instanceof b;
console.log(a === 4);

;__ce.end("true\n");
