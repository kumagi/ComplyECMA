/*---
description: yantra es6/Syntax/generators/update.js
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
class A {
    *g1(n) {
        yield n;
        this.m++;
    }
}

var a = new A();

var a = Array.from(a.g1(5));
assert.strictEqual(a.toString(), '5');
;__ce.end(undefined);
