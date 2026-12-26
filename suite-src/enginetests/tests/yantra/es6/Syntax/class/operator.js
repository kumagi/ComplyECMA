/*---
description: yantra es6/Syntax/class/operator.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
class A {

    constructor() {
        this.ids = 1;
    }

    process() {
        return this.ids++;
    }
}

var a1 = new A();

assert.strictEqual(a1.process(), 1);
assert.strictEqual(a1.process(), 2);
assert.strictEqual(a1.ids, 3);

;__ce.end(undefined);
