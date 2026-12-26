/*---
description: echojs iife7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var foo = (function (a, b) {
    return a * 10;
})(10);

console.log(foo);

;__ce.end("100\n");
