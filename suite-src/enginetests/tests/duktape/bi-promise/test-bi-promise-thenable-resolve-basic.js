/*---
description: duk bi-promise/test-bi-promise-thenable-resolve-basic.js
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
2 function function
fulfill: 123
===*/

// Basic thenable: Promise is resolved with a plain object with a callable
// .then value.

var P = Promise.resolve().then(function () {
    return {
        then: function (resolve, reject) {
            print(arguments.length, typeof resolve, typeof reject);
            resolve(123);
        }
    };
});
P.then(function (v) {
    print('fulfill:', v);
}, function (e) {
    print('reject:', e);
});

print('done');


;__ce.end("done\n2 function function\nfulfill: 123\n", $DONE);
