/*---
description: echojs addeq1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = "hello ";
a += "world";

console.log(a);

var b = 10;
b += 5;

console.log(b);

var c = 2;

(function () {
    c += 2;
})();

console.log(c);

;__ce.end("hello world\n15\n4\n");
