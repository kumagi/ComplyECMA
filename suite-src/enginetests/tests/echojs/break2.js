/*---
description: echojs break2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
a: {
    console.log("hello world");
    break a;
    console.log("goodbye world");
}

;__ce.end("hello world\n");
