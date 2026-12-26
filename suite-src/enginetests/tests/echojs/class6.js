/*---
description: echojs class6.js
info: source=echojs license=MIT rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// generator: esm
class C {
    foo() {
        console.log("hi");
    }
}

let c = new C();
c.foo();
c["foo"]();

;__ce.end("hi\nhi\n");
