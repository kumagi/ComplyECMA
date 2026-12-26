/*---
description: yantra es6/Syntax/class/simple.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
class Shape {

    constructor() {
        this.a = 1;
    }

};

let a = new Shape();

assert(a instanceof Shape);
assert.strictEqual(1, a.a);

class Circle extends Shape {

    constructor() {
        super();
        this.b = 1;
    }

}

let b = new Circle();
assert(b instanceof Circle);
assert(b instanceof Shape);
assert.strictEqual(1, b.a);
assert.strictEqual(1, b.b);
;__ce.end(undefined);
