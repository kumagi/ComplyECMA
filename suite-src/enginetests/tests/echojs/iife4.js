/*---
description: echojs iife4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var x = "hello world";

console.log(x);
var bye = (function () {
    var x = "goodbye world";
    return x;
})();
console.log(bye);
console.log(x);

;__ce.end("hello world\ngoodbye world\nhello world\n");
