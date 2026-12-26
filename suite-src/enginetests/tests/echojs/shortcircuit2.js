/*---
description: echojs shortcircuit2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function foo(a, b) {
    b || (b = a);
    console.log(b);
}

foo(5);
foo(5, "hi");

;__ce.end("5\nhi\n");
