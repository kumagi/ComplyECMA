/*---
description: echojs exc7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    console.log("hello");
} finally {
    console.log("goodbye");
}

;__ce.end("hello\ngoodbye\n");
