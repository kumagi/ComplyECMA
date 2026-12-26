/*---
description: yantra es6/Syntax/destructuring/parameter-defaults-with-this.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
class Operation {
    root = 1;
    add(a, b = this.root) {
        return a + b;
    }
}

var a = new Operation();

assert.strictEqual(4, a.add(3));
assert.strictEqual(3, a.add(1,2));

;__ce.end(undefined);
