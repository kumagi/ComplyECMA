/*---
description: echojs object15.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var key1 = "xxxhello world";
var key2 = key1.substr(3, 15);
var key3 = "hello world";

var a = {};
a[key2] = 5;
console.log(a[key3]);

;__ce.end("5\n");
