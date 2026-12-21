/*---
description: duk bi-promise/test-bi-promise-constructor-try-success.js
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

var P = Promise.try(function () {
    return 123;
});
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', e);
});
print('done');


;__ce.end("done\nfulfill: 123\n", $DONE);
