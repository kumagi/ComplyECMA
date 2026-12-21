/*---
description: duk bi-promise/test-bi-promise-proto-then-override.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*===
overridden then() called
overridden then() called
done
then fulfill 1: 123
then reject 2: aiee
===*/

// Promise.prototype.then() may be overridden, which affects some opportunities
// for optimization.

var oldThen = Promise.prototype.then;
Promise.prototype.then = function (onFulfilled, onRejected) {
    print('overridden then() called');
    return oldThen.call(this, onFulfilled, onRejected);
}

var P = Promise.resolve(123);
P.then(function (v) {
    print('then fulfill 1:', v);
    throw 'aiee';
}, function (e) {
    print('then reject 1:', String(e));
}).then(function (v) {
    print('then fulfill 2:', v);
}, function (e) {
    print('then reject 2:', String(e));
});

print('done');


;__ce.end("overridden then() called\noverridden then() called\ndone\nthen fulfill 1: 123\nthen reject 2: aiee\n", $DONE);
