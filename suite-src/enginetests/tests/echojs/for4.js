/*---
description: echojs for4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
for (var i = 0; i < 5; i++) {
    var i_ = i;
    (function () {
        console.log("hello world " + i_);
    })();
}

;__ce.end("hello world 0\nhello world 1\nhello world 2\nhello world 3\nhello world 4\n");
