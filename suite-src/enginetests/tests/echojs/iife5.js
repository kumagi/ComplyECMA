/*---
description: echojs iife5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var x = "hello world";

console.log(x);
(function () {
    var x = "goodbye world";
    console.log(x);
    return x;
})();
console.log(x);

;__ce.end("hello world\ngoodbye world\nhello world\n");
