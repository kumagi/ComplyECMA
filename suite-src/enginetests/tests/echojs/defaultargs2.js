/*---
description: echojs defaultargs2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function foo(b, a = "hello") {
    console.log(a);
}

function bar(b1, b2) {
    foo(b1, b2);
}

bar(5, "goodbye");
bar(7);

;__ce.end("goodbye\nhello\n");
