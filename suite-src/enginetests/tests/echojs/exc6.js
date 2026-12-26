/*---
description: echojs exc6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    console.log("goodbye world");
} catch (e) {
    console.log("exception, yo");
} finally {
    console.log("hello world");
}

;__ce.end("goodbye world\nhello world\n");
