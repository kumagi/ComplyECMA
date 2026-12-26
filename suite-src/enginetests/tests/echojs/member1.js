/*---
description: echojs member1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var foo = {};
foo.bar = {};
foo.bar.baz = "hello world";

console.log(foo.bar.baz);

;__ce.end("hello world\n");
