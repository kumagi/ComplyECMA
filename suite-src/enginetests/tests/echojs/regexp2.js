/*---
description: echojs regexp2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var re = new RegExp("hello");

console.log("hello, world".replace(re, "goodbye"));
console.log("hello, world, hello".replace(re, "goodbye"));

re = /hello/;

console.log("hello, world".replace(re, "goodbye"));
console.log("hello, world, hello".replace(re, "goodbye"));

;__ce.end("goodbye, world\ngoodbye, world, hello\ngoodbye, world\ngoodbye, world, hello\n");
