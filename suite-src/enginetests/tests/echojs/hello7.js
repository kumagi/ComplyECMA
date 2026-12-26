/*---
description: echojs hello7.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function hello_outer(x) {
    return function () {
        console.log(x);
    };
}

var hello_inner = hello_outer("hello world");
hello_inner();

;__ce.end("hello world\n");
