/*---
description: echojs fib1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function fib(n) {
    var a = 1;
    var b = 0;
    var SZ = Math.pow(2, 64);

    for (var i = 0; i < n; i++) {
        var t = b;
        b = (a + b) % SZ;
        a = t;
    }

    return b;
}

console.log(fib(50));

;__ce.end("12586269025\n");
