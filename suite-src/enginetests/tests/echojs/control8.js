/*---
description: echojs control8.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i;
for (i = 0; i < 10; i = i + 1) {
    console.log("hello world");
    if (i == 5) break;
}

;__ce.end("hello world\nhello world\nhello world\nhello world\nhello world\nhello world\n");
