/*---
description: yantra es6/Syntax/class/static.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
// hoisting of class is pending !!

class Shape {

    static a = 1;

    static get shapeName() {
        return Shape._name;
    }
    static set shapeName(v) {
        Shape._name = v;
    }

}

Shape.shapeName = "shape";
assert.strictEqual("shape", Shape.shapeName);

assert.strictEqual(1, Shape.a);
;__ce.end(undefined);
