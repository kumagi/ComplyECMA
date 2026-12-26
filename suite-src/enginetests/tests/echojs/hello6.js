/*---
description: echojs hello6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function hello_outer(x) {
    function hello_inner() {
        console.log(x);
    }

    hello_inner();
}

hello_outer("hello world");

;__ce.end("hello world\n");
