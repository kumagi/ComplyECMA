/*---
description: duk bi-promise/test-bi-promise-constructor-basic-4.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*===
- resolve() may be given a Promise
done
fulfill: 123
===*/

print('- resolve() may be given a Promise');
var otherResolve, otherReject;
var other = new Promise(function (resolve, reject) {
    otherResolve = resolve;
    otherReject = reject;
});
var p = new Promise(function (resolve, reject) {
    resolve(other);
});
p.then(function (val) {
    print('fulfill:', val);
}, function (err) {
    print('reject:', err);
});
otherResolve(123);

print('done');


;__ce.end("- resolve() may be given a Promise\ndone\nfulfill: 123\n", $DONE);
