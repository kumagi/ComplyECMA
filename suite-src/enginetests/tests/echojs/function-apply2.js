/*---
description: echojs function-apply2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function wrapFunction(fn) {
    return function () {
        console.log("before apply");
        fn.apply(null, ["hello world"]);
        console.log("after apply");
    };
}

var log = wrapFunction(console.log);
log("hello world");

;__ce.end("before apply\nhello world\nafter apply\n");
