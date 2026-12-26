/*---
description: echojs arguments3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo(n) {
    console.log(n);
}

function bar() {
    foo.apply(null, arguments);
}

bar("hello world");

;__ce.end("hello world\n");
