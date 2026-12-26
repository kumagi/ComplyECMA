/*---
description: echojs for5.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

var a = Array(5);
for (var i = 0; i < 5; i++) {
    let i_ = i;
    a[i] = function () {
        console.log("hello world " + i_);
    };
}
for (i = 0; i < 5; i++) {
    a[i]();
}

;__ce.end("hello world 0\nhello world 1\nhello world 2\nhello world 3\nhello world 4\n");
