/*---
description: echojs defaultargs1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function foo(a = "hello") {
    console.log(a);
}

foo();
foo("world");

;__ce.end("hello\nworld\n");
