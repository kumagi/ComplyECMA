/*---
description: duk bi-promise/test-bi-promise-resolve-constructable.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js, duktape-util-base.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*@include util-base.js@*/

/*===
function
TypeError
done
===*/

var resolveFn;

var P = new Promise(function (resolve, reject_unused) {
    print(typeof resolve);
    resolveFn = resolve;
});
P.then(function (val) {
    print('fulfill:', val);
}, function (err) {
    print('reject:', err);
});

try {
    var tmp = new resolveFn(123);
    print('constructor result:', typeof tmp);
} catch (e) {
    print(e.name);
}

print('done');


;__ce.end("function\nTypeError\ndone\n", $DONE);
