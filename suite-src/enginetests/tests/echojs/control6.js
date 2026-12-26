/*---
description: echojs control6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var j = 0;
outer: while (j < 5) {
    j = j + 1;
    var i = 0;
    while (i < 10) {
        console.log("hello world");
        continue outer;
    }
}

;__ce.end("hello world\nhello world\nhello world\nhello world\nhello world\n");
