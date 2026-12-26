/*---
description: echojs instanceof2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    console.log(1);
    4 instanceof 5;
    console.log(2);
} catch (e) {
    console.log(3);
    console.log(e.name);
    console.log(4);
}

;__ce.end("1\n3\nTypeError\n4\n");
