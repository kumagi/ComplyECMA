/*---
description: echojs instanceof1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function Foo() {}

var foo = new Foo();

if (foo instanceof Foo) console.log("hello world");
else console.log("goodbye cruel world");

;__ce.end("hello world\n");
