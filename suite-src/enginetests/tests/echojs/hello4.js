/*---
description: echojs hello4.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function outer_hello() {
    var x = "hello world";
    return function () {
        console.log(x);
    };
}
outer_hello()();

;__ce.end("hello world\n");
