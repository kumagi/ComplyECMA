/*---
description: echojs control9.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var i, j;

outer: for (j = 0; j < 10; j = j + 1) {
    for (i = 0; i < 10; i = i + 1) {
        console.log("hello world");
        if (i == 5) break outer;
    }
}

;__ce.end("hello world\nhello world\nhello world\nhello world\nhello world\nhello world\n");
