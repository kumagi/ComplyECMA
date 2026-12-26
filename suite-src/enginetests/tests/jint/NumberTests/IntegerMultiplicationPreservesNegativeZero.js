/*---
description: jint NumberTests::IntegerMultiplicationPreservesNegativeZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
    var zero = 0, negFive = -5, five = 5;
    var r = [];
    r.push(Object.is(zero * negFive, -0));
    r.push(Object.is(negFive * zero, -0));
    r.push(Object.is(zero * five, 0));
    r.push(Object.is(zero * zero, 0));
    r.push(Object.is(0 * -5, -0));
    var arr = [0, -5];
    r.push(Object.is(arr[0] * arr[1], -0));
    var o = { a: 0, b: -5 };
    r.push(Object.is(o.a * o.b, -0));
    function f(x, y) { return x * y; }
    r.push(Object.is(f(0, -5), -0));
    var acc = 0; acc *= -5;
    r.push(Object.is(acc, -0));
    var acc2 = -5; acc2 *= 0;
    r.push(Object.is(acc2, -0));
    var acc3 = 0; acc3 *= 5;
    r.push(Object.is(acc3, 0));
    // discard-mode numeric-assignment shape (x = a * b as a statement, LHS already
    // a number so the unboxed-slot store engages) and a first-assignment variant
    // that exercises the value-producing binary lane instead
    var prod = 1; prod = zero * negFive;
    r.push(Object.is(prod, -0));
    var prod2 = 1; prod2 = negFive * zero;
    r.push(Object.is(prod2, -0));
    var prod3; prod3 = zero * five;
    r.push(Object.is(prod3, 0));
    return r.join(',');
})(), "true,true,true,true,true,true,true,true,true,true,true,true,true,true");

;__ce.end(undefined);
