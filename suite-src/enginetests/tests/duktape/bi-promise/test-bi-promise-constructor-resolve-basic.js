/*---
description: duk bi-promise/test-bi-promise-constructor-resolve-basic.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict, async]
---*/
/*---
duktape_polyfills:
  promise: true
---*/

/*===
done
fulfill: 123
===*/

var P = Promise.resolve(123);
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', String(e));
});

print('done');


;__ce.end("done\nfulfill: 123\n", $DONE);
