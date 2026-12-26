/*---
description: echojs control10.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var j, i;
outer: for (j = 0; j < 5; j = j + 1) {
    for (i = 0; i < 5; i = i + 1) {
        console.log("hello world");
        continue outer;
    }
}

;__ce.end("hello world\nhello world\nhello world\nhello world\nhello world\n");
