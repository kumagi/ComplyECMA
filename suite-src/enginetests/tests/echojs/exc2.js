/*---
description: echojs exc2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    throw "hello world";
    console.log("goodbye world");
} catch (e) {
    console.log(e);
}

;__ce.end("hello world\n");
