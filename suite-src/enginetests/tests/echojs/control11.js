/*---
description: echojs control11.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i;
for (i = 0; i < 5; i = i + 1) {
    console.log("hello world");
    continue;
    console.log("not reached");
}

;__ce.end("hello world\nhello world\nhello world\nhello world\nhello world\n");
