/*---
description: echojs closure3.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

let a = 5;
function b() {
    console.log(a);
}

function c() {
    let d = 6;
    function e() {
        console.log(a);
    }
    function f() {
        console.log(d * a);
    }

    e();
    f();
}

b();
c();

;__ce.end("5\n5\n30\n");
