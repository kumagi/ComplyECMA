/*---
description: yantra es5/Syntax/for.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = 1;
for (; ;) {
    a++;
    if (a === 10) {
        break;
    }
}
assert.strictEqual(10, a);

class A {

    init() {
        this.a = 10;
    }

    check() {
        this.a++ < 10;
    }

    run() {

        for (this.init(); this.check();) {
            this.nothing();
        }
        assert.strictEqual(this.a, 11);
    }

    nothing() {

    }

}

var a1 = new A();
a1.run();

;__ce.end(undefined);
