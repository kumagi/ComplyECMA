/*---
description: echojs delete1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = {};
a.foo = 5;
console.log(a.foo);
delete a.foo;
console.log(a.foo);

;__ce.end("5\nundefined\n");
