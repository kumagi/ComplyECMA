/*---
description: echojs exc1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
try {
    throw "hello world";
} catch (e) {
    console.log("caught exception");
    console.log(typeof e);
    console.log(e);
}
console.log("done");

;__ce.end("caught exception\nstring\nhello world\ndone\n");
