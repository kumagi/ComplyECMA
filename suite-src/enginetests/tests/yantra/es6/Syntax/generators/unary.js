/*---
description: yantra es6/Syntax/generators/unary.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
//function* g1() {
//    yield 0;
//    yield 1;
//    yield 2;
//}

//let g = g1();
//let c = g.next();
//assert.strictEqual(0, c.value);
//assert.strictEqual(false, c.done);
//c = g.next();
//assert.strictEqual(1, c.value);
//assert.strictEqual(false, c.done);
//c = g.next();
//assert.strictEqual(2, c.value);
//assert.strictEqual(false, c.done);

//c = g.next();
//assert.strictEqual(undefined, c.value);
//assert.strictEqual(true, c.done);
let a = 4;
let m;
class A {
    *g1(n) {
        m = a = !(yield n);
    }
}

var r = new A();

var ra = Array.from(r.g1(5));
assert.strictEqual(ra.toString(), '5');
;__ce.end(undefined);
