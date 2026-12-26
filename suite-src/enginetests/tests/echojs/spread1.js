/*---
description: echojs spread1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function foo(...args) {
    console.log(args.length);
    console.log(args.join(" "));
}

foo("hello", "world");

function foo2(x, ...args) {
    console.log(args.length);
    console.log(x);
    console.log(args.join(" "));
}

foo2(5);
foo2(2, "hello", "world");

;__ce.end("2\nhello world\n0\n5\n\n2\n2\nhello world\n");
