/*---
description: echojs new1.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function F() {
    this.hi = "hello from echo-js";
    this.sayHi = function () {
        console.log(this.hi);
    };
}

var f = new F();
f.sayHi();

;__ce.end("hello from echo-js\n");
