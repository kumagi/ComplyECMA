/*---
description: duk bi-promise/test-bi-promise-constructor-try-error.js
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
reject: RangeError: aiee
===*/

var P = Promise.try(function () {
    throw new RangeError('aiee');
});
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', String(e));
});
print('done');


;__ce.end("done\nreject: RangeError: aiee\n", $DONE);
