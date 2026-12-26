/*---
description: echojs control7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i = 0;
while (i < 5) {
    console.log("hello world");
    i = i + 1;
    continue;
    console.log("not reached");
}

;__ce.end("hello world\nhello world\nhello world\nhello world\nhello world\n");
