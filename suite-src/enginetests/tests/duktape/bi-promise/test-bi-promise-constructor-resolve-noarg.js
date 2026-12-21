/*---
description: duk bi-promise/test-bi-promise-constructor-resolve-noarg.js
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
fulfill, values match true
2 undefined undefined
===*/

// Missing argument and void 0 are handled the same.

var P = Promise.resolve();
var Q = Promise.resolve(void 0);

Promise.all([ P, Q ]).then(function (v) {
    print('fulfill, values match', v[0] === v[1]);
    print(v.length, v[0], v[1]);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\nfulfill, values match true\n2 undefined undefined\n", $DONE);
