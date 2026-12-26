/*---
description: echojs exc3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    throw "hello world";
} catch (e) {
    console.log(e);
} finally {
    console.log("goodbye world");
}

;__ce.end("hello world\ngoodbye world\n");
