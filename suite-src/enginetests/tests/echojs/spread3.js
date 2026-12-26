/*---
description: echojs spread3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

function foo(a, b, c) {
    console.log(a);
    console.log(b);
    console.log(c);
}

foo(1, ...[2, 3]);
// these two fail due to esprima parse errors. need to check the spec
//foo(...[1,2], 3);
//foo(...[1],...[2],...[3]);

;__ce.end("1\n2\n3\n");
