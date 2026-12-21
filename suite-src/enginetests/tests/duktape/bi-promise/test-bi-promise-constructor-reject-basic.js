/*---
description: duk bi-promise/test-bi-promise-constructor-reject-basic.js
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
reject: 123
===*/

var P = Promise.reject(123);
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\nreject: 123\n", $DONE);
