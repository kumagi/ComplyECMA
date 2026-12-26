/*---
description: echojs symbol-tostringtag2.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm

class Foo {
    get [Symbol.toStringTag]() {
        return "Fooooo";
    }
}

var a = new Foo();
console.log(a.toString());

;__ce.end("[object Fooooo]\n");
