/*---
description: echojs hello3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function outer_hello() {
    var x = "hello world";
    function inner_hello() {
        console.log(x);
    }
    inner_hello();
}
outer_hello();

;__ce.end("hello world\n");
