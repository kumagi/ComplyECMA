/*---
description: echojs iife1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function sayIt(x, w) {
    console.log(x + w);
}

var x = "hello";
var world = " world";

sayIt(x, world);
(function () {
    var x = "goodbye";
    sayIt(x, world);
})();
sayIt(x, world);

;__ce.end("hello world\ngoodbye world\nhello world\n");
