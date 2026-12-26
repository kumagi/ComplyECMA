/*---
description: yantra es6/Syntax/class/constructor.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
class A {

    constructor(a) {
        this.a = a;
    }
}

var a = new A(1);

assert.strictEqual(a.a, 1);
;__ce.end(undefined);
