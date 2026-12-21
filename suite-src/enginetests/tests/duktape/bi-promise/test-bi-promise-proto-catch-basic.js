/*---
description: duk bi-promise/test-bi-promise-proto-catch-basic.js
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
then reject: 123
catch reject: 123
===*/

P = Promise.reject(123);
P.then(function (v) {
    print('then fulfill:', v);
}, function (e) {
    print('then reject:', e);
});
P.catch(function (e) {
    print('catch reject:', e);
});

print('done');


;__ce.end("done\nthen reject: 123\ncatch reject: 123\n", $DONE);
